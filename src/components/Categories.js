// ES7+ React/Redux/React-Native snippets
import React, { Component } from "react";

export class Categories extends Component {
  constructor(props) {
    super(props)
    this.state = {
        categories: [
            {
                key: 'all',
                name: 'Все'
            },
            {
                key: 'light',
                name: 'Светильники'
            },
            {
                key: 'chairs',
                name: 'Стулья'
            },
            {
                key: 'tables',
                name: 'Столы'
            },
            {
                key: 'sofa',
                name: 'Диваны'
            }
        ]
    }
  }
  render() {
    return <div className="categories">
        {this.state.categories.map(el => (
            <div key={el.key} onClick={() => this.props.chooseCategory(el.key)}>{el.name}</div>
        ))}
    </div>;
  }
}

export default Categories;
