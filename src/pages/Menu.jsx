function Menu() {
  return (
    <div className="page">
      <h2>Menu</h2>

      <div className="menu">
        <div className="card">
          <h3>Burger</h3>
          <p>₱50</p>
          <button>Add to Order</button>
        </div>

        <div className="card">
          <h3>Fries</h3>
          <p>₱30</p>
          <button>Add to Order</button>
        </div>

        <div className="card">
          <h3>Softdrink</h3>
          <p>₱20</p>
          <button>Add to Order</button>
        </div>
      </div>
    </div>
  );
}
export default Menu;
