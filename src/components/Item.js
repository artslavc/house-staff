import { Component } from "react";

const h2_style = {
  position: "relative",
  left: "18px",
}

export class Item extends Component {
  render() {
    return (
      <div className="item">
        <img alt={this.props.title} src={"./img/" + this.props.item.img} onClick={() => this.props.onShowItem(this.props.item)} />
        <h2 style={h2_style}>{this.props.item.title}</h2>
        <p>{this.props.item.desk}</p>  
        <b>
          <strong>{this.props.item.price}$</strong>
        </b>
        <div
          className="add-to-cart"
          onClick={() => this.props.onAdd(this.props.item)}
        >
          +
        </div>
      </div>
    );
  }
}

export default Item;
