import React from "react";
import "./OrderSuccess.css";
import { useNavigate } from "react-router-dom";
import { MdRoomService } from "react-icons/md";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-wrapper">
      <div className="success-animation">
        <div className="checkmark-circle">
          <div className="checkmark">&#10004;</div>
        </div>
        <h2>Order Placed Successfully!</h2>
<p className="desc1-success">
  Your delicious food is being prepared <MdRoomService size={30} style={{ verticalAlign: "middle", marginLeft: "6px" }} />
</p>
        <p className="estimated-time">Estimated Time: <strong style={{color:"black"}}>25–30 mins</strong></p>

        <div className="button-group">
          <button onClick={() => navigate("/orders")} className="success-btn">
            View Order Summary
          </button>
          <button onClick={() => navigate("/")} className="success-btn secondary">
           Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
