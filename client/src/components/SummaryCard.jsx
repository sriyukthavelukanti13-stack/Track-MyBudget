function SummaryCard({ title, value }) {

  return (

    <div
      style={{
        border: "1px solid gray",
        padding: "20px",
        borderRadius: "10px",
        width: "220px",
      }}
    >

      <h3>{title}</h3>

      <h2>{value}</h2>

    </div>
  );
}

export default SummaryCard;