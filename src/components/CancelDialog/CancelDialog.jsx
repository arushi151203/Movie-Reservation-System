import "./CancelDialog.css";

export default function CancelDialog({

    isOpen,
    booking,
    onClose,
    onConfirm

}){

    if(!isOpen) return null;

    return(

        <div className="dialog-overlay">

            <div className="dialog-box">

                <h2>Cancel Booking</h2>

                <p>
                    Are you sure you want to cancel this booking?
                </p>

                <div className="dialog-details">

<h3>{booking?.movie?.title}</h3>
                   <p>Seats: {booking?.seats?.join(", ")}</p>
            <p>Show: {booking?.showTime}</p>

                </div>

                <p className="warning">

                    This action cannot be undone.

                </p>

                <div className="dialog-buttons">

                    <button
                        className="keep-btn"
                        onClick={onClose}
                    >
                        Keep Booking
                    </button>

                    <button
                        className="cancel-booking-btn"
                        onClick={onConfirm}
                    >
                        Yes, Cancel
                    </button>

                </div>

            </div>

        </div>

    )

}