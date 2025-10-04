import React from "react";
import imgWhatsapp from "../../assets/whatsapp.png";

const WhatsappButton = () => {
  const encodedMessage = encodeURIComponent(
    "Hello! I would like to inquire about your toys rental plan."
  );
  const phoneNumber = "919824823222"; // Replace with your WhatsApp number

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodedMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 rounded-full shadow-lg hover:scale-110 transition-all"
    >
      <img src={imgWhatsapp} alt="WhatsApp" className="w-16 h-16" />
    </a>
  );
};

export default WhatsappButton;
