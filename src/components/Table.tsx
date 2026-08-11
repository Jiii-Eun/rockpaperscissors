const Table = ({ rows }: { rows: { td: string; desc: string }[] }) => {
  return (
    <div className="flex-container">
      <table className="border">
        <tbody>
          {rows.map((row) => (
            <tr key={row.td}>
              <td className="border">{row.td}</td>
              <td className="border">{row.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
