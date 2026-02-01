import React from 'react';
import '../styles/components/_modal.scss'; // Reuse public styles or create new

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="modal modal--open"> {/* Reuse the class we defined for Public */}
            <div className="modal__overlay" onClick={onClose}></div>
            <div className="modal__container">
                <header className="modal__header">
                    <h3 className="modal__title">{title}</h3>
                    <button className="modal__close" onClick={onClose}>&times;</button>
                </header>
                <div className="modal__content">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;
