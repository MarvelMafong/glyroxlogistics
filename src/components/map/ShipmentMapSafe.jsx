// src/components/map/ShipmentMapSafe.jsx
import { Component } from "react";
import ShipmentMap from "./ShipmentMap.jsx";

class ShipmentMapSafeInner extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Map error" };
  }

  componentDidCatch(error, info) {
    console.error("ShipmentMap error", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <p className="small-muted" style={{ marginTop: 6, color: "crimson" }}>
          Map failed to render: {this.state.message}
        </p>
      );
    }
    return <ShipmentMap {...this.props} />;
  }
}

export default function ShipmentMapSafe(props) {
  return <ShipmentMapSafeInner {...props} />;
}
