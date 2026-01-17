# Portfolio Rebalance Exercise

This project implements a simple portfolio rebalance logic as requested
in the technical assignment.

## Scope

- Domain logic only
- No UI
- No persistence
- No market simulation

Stock prices are assumed to be already updated and available at runtime.

## How it works

1. The portfolio has:
   - A list of owned stocks (symbol, quantity, current price)
   - A target allocation (percentage per stock)

2. When prices change, the portfolio may become unbalanced.

3. The `rebalance()` method:
   - Calculates the total portfolio value
   - Computes the target value per stock
   - Determines whether each stock should be bought, sold, or held

The method returns instructions only; it does not mutate the portfolio.

## Running the example

You can import the `Portfolio` class and create an instance manually
to test different scenarios.

This implementation focuses on clarity, correctness, and scope alignment
with the assignment requirements.

## Design Notes

- Some assumptions were clarified early in the process to avoid overengineering and to keep the implementation aligned with the scope of the exercise.
- The solution focuses on domain logic only, as the assignment does not require UI, persistence, or external integrations.
- Stock prices are assumed to be already updated, per the problem statement.
- The rebalance operation is implemented as a pure calculation that returns buy/sell instructions without mutating state.
- Simplicity and clarity were prioritized over additional abstractions.

## Example

An example usage is included at the bottom of `portfolio.ts`.
Run it with:

```bash
ts-node portfolio.ts
```

Thanks for reviewing this exercise.
