'use client'
import { useState, useEffect } from "react";

const initialStocks = [
  { symbol: "AAPL", price: 190 },
  { symbol: "TSLA", price: 210 },
  { symbol: "MSFT", price: 420 },
  { symbol: "TD", price: 82 },
  { symbol: "SHOP", price: 95 }
];

export default function Home() {
  const [stocks, setStocks] = useState(initialStocks);
  const [balance, setBalance] = useState(10000);
  const [portfolio, setPortfolio] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev =>
        prev.map(s => ({
          ...s,
          price: (s.price * (1 + (Math.random() - 0.5) * 0.02)).toFixed(2)
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const buy = (s) => {
    if (balance >= s.price) {
      setBalance(balance - s.price);
      setPortfolio({
        ...portfolio,
        [s.symbol]: (portfolio[s.symbol] || 0) + 1
      });
    }
  };

  const sell = (s) => {
    if (!portfolio[s.symbol]) return;
    setBalance(balance + Number(s.price));
    setPortfolio({
      ...portfolio,
      [s.symbol]: portfolio[s.symbol] - 1
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>📈 Trading Academy Pro</h1>

      <h2>Simulator</h2>
      <p>Balance: ${balance.toFixed(2)}</p>

      {stocks.map(s => (
        <div key={s.symbol} style={{ marginBottom: 10 }}>
          {s.symbol} - ${s.price}
          <button onClick={() => buy(s)} style={{ marginLeft: 10 }}>Buy</button>
          <button onClick={() => sell(s)} style={{ marginLeft: 5 }}>Sell</button>
        </div>
      ))}

      <h3>Portfolio</h3>
      {Object.entries(portfolio).map(([k,v]) => (
        <p key={k}>{k}: {v}</p>
      ))}

      <hr />

      <h2>Long-Term Investing</h2>
      <p>Estimate growth using ~7% annual return</p>
    </div>
  );
}
