import React from "react";

const Alert = (props) => (
    <div className="alert-container">
        <u1>
            {props.validationMessages.map((message, index) =><li key={index}>{message}</li>)}
        </u1>
    </div>
);

export default Alert;