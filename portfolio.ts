/**
 * Simple Portfolio rebalance implementation.
 *
 * NOTE:
 * - This is a domain-level solution only.
 * - No UI, no persistence, no external price simulation.
 * - Prices are assumed to be already updated (as stated in the assignment).
 *
 * The goal is to determine which stocks should be bought or sold
 * to match a target allocation after price changes.
 */

type Action = 'BUY' | 'SELL' | 'HOLD';

interface Stock {
  symbol: string;
  currentPrice: number; // latest available price
  quantity: number;     // owned shares
}

interface Allocation {
  symbol: string;
  percentage: number;  // e.g. 0.4 for 40%
}

interface RebalanceAction {
  symbol: string;
  action: Action;
  value: number; // monetary value to buy/sell
}

class Portfolio {
  private stocks: Stock[];
  private allocations: Allocation[];

  constructor(stocks: Stock[], allocations: Allocation[]) {
    this.stocks = stocks;
    this.allocations = allocations;
  }

  /**
   * Calculates which stocks should be bought or sold
   * to match the target allocation based on current prices.
   */
  rebalance(): RebalanceAction[] {
    const totalValue = this.getTotalValue();

    return this.allocations.map(allocation => {
      const stock = this.findStock(allocation.symbol);

      const currentValue = stock.currentPrice * stock.quantity;
      const targetValue = totalValue * allocation.percentage;
      const difference = currentValue - targetValue;

      if (difference > 0) {
        return {
          symbol: stock.symbol,
          action: 'SELL',
          value: difference
        };
      }

      if (difference < 0) {
        return {
          symbol: stock.symbol,
          action: 'BUY',
          value: Math.abs(difference)
        };
      }

      return {
        symbol: stock.symbol,
        action: 'HOLD',
        value: 0
      };
    });
  }

  private getTotalValue(): number {
    return this.stocks.reduce(
      (sum, stock) => sum + stock.currentPrice * stock.quantity,
      0
    );
  }

  private findStock(symbol: string): Stock {
    const stock = this.stocks.find(s => s.symbol === symbol);
    if (!stock) {
      throw new Error(`Stock ${symbol} not found in portfolio`);
    }
    return stock;
  }
}

// --------------------
// Example usage
// --------------------

const stocks: Stock[] = [
    { symbol: 'META', currentPrice: 200, quantity: 2 }, // $400
    { symbol: 'AAPL', currentPrice: 100, quantity: 4 }  // $400
  ];
  
  const allocations: Allocation[] = [
    { symbol: 'META', percentage: 0.4 },
    { symbol: 'AAPL', percentage: 0.6 }
  ];
  
  const portfolio = new Portfolio(stocks, allocations);
  
  console.log(portfolio.rebalance());  
