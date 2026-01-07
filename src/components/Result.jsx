function Result({ result }) {
  function formatResult(x) {
    if (Number.isNaN(result)) {
      return <p style={{ color: "red" }}>⚠ 計算できません（NaN）</p>;
    }
    if (x === 0) return "0";

    if (x < 1e-6) {
      return x.toExponential(6);
    }

    return x.toFixed(6);
  } 
  if (result === null) return null;

  return (
    <>
      <h2>結果</h2>
      <p>{formatResult(result)}{result > 1e-6 ? ` (${formatResult(result * 100)}%)` : ""}</p>
    </>
  );
}

export default Result;

