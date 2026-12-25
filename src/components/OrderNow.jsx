

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./OrderNow.css";

function OrderNow() {

  // =========================
  // FORM DATA
  // =========================

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    whatsapp: "",
    email: "",
    offer: "1",
    quantity: 3,
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Book image path
  const bookImage = "public/book_image.png";

  // =========================
  // OFFERS
  // =========================

  const offers = [
    {
      id: "1",
      title: "1 Book",
      discount: "Regular Price",
      description: "Perfect for individual readers."
    },
    {
      id: "2",
      title: "2 Books",
      discount: "Save 20%",
      description: "Get more, save more!",
      ribbon: "Special Offer"
    },
    {
      id: "3+",
      title: "3+ Books",
      discount: "Save 30%",
      description: "A greater discount for spreading the wisdom.",
      ribbon: "Exclusive Deal"
    }
  ];

  // =========================
  // SELECT OFFER
  // =========================

  const selectOffer = (offerId) => {
    setFormData((prev) => ({
      ...prev,
      offer: offerId,
      quantity: offerId === "3+" ? Math.max(3, prev.quantity) : offerId === "2" ? 2 : 1
    }));

    setSubmitted(false);
  };

  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mobile number: only 10 digits
    if (name === "mobile" || name === "whatsapp") {
      if (!/^\d{0,10}$/.test(value)) return;
    }

    // PIN code: only 6 digits
    if (name === "pincode") {
      if (!/^\d{0,6}$/.test(value)) return;
    }

    // Quantity: only numbers
    if (name === "quantity") {
      if (!/^\d*$/.test(value)) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setSubmitted(false);
  };

  // =========================
  // FORM VALIDATION
  // =========================

  const validateForm = () => {
  let newErrors = {};

  // Full Name
  if (!formData.fullName.trim()) {
    newErrors.fullName = "Full name is required";
  } else if (!/^[A-Za-z][A-Za-z\s.'-]{2,}$/.test(formData.fullName.trim())) {
    newErrors.fullName = "Enter a valid name (minimum 3 characters)";
  }

  // Mobile Number
  if (!formData.mobile.trim()) {
    newErrors.mobile = "Mobile number is required";
  } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
    newErrors.mobile = "Mobile number must contain exactly 10 digits";
  }

  // WhatsApp Number
  if (!formData.whatsapp.trim()) {
    newErrors.whatsapp = "WhatsApp number is required";
  } else if (!/^[0-9]{10}$/.test(formData.whatsapp)) {
    newErrors.whatsapp = "WhatsApp number must contain exactly 10 digits";
  }

  // Email
  if (!formData.email.trim()) {
    newErrors.email = "Email address is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
    newErrors.email = "Enter a valid email address";
  }

  // Address
  if (!formData.address.trim()) {
    newErrors.address = "Delivery address is required";
  } else if (formData.address.trim().length < 15) {
    newErrors.address = "Address must contain at least 15 characters";
  }

  // City
  if (!formData.city.trim()) {
    newErrors.city = "City is required";
  } else if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(formData.city.trim())) {
    newErrors.city = "Enter a valid city name";
  }

  // State
  if (!formData.state.trim()) {
    newErrors.state = "State is required";
  } else if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(formData.state.trim())) {
    newErrors.state = "Enter a valid state name";
  }

  // PIN Code
  if (!formData.pincode.trim()) {
    newErrors.pincode = "PIN code is required";
  } else if (!/^[0-9]{6}$/.test(formData.pincode)) {
    newErrors.pincode = "PIN code must contain exactly 6 digits";
  }

  // Quantity
  if (
    formData.offer === "3+" &&
    (!formData.quantity || Number(formData.quantity) < 3)
  ) {
    newErrors.quantity = "Minimum 3 books are required for this offer";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};
  // =========================
  // SUBMIT FORM
  // =========================
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    setSubmitted(false);
    return;
  }

  try {
    const templateParams = {
      customer_name: formData.fullName,
      customer_email: formData.email,
      mobile: formData.mobile,
      whatsapp: formData.whatsapp,
      selected_offer: formData.offer,
      quantity: formData.offer === "3+" ? formData.quantity : formData.offer,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      order_message: `
        Name: ${formData.fullName}
        Email: ${formData.email}
        Mobile: ${formData.mobile}
        WhatsApp: ${formData.whatsapp}
        Offer: ${formData.offer}
        Quantity: ${formData.quantity}
        Address: ${formData.address}
        City: ${formData.city}
        State: ${formData.state}
        PIN: ${formData.pincode}
      `
    };

    await emailjs.send(
      "service_k7swk6h",
      "template_7eofhhf",
      templateParams,
      {
        publicKey: "SZ8jj4aZJCjtoqFk5"
      }
    );

    setSubmitted(true);

    setTimeout(() => {
      document.getElementById("order-success")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);

  } catch (error) {
    console.error("Email sending failed:", error);
    alert("Unable to submit your order. Please try again.");
  }
};
  // =========================
  // SCROLL TO ORDER FORM
  // =========================

  const scrollToForm = () => {
    document.getElementById("order-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  // =========================
  // REUSABLE ERROR MESSAGE
  // =========================

  const ErrorMessage = ({ name }) => {
    if (!errors[name]) return null;

    return (
      <small className="error-text">
        {errors[name]}
      </small>
    );
  };

  // =========================
  // JSX
  // =========================

  return (

    <section className="order-section" id="order">

      {/* =========================
          HERO SECTION
      ========================= */}

      <div className="order-hero">

        {/* LEFT CONTENT */}

        <div className="hero-content">

         

          <h1>
            Bring Home the
            <br />
            Wisdom of
            <br />
            <span>Krishna's Mirror</span>
          </h1>

          <div className="gold-divider">
            <span></span>
            <b>✥</b>
            <span></span>
          </div>

          <p>
            Discover the timeless teachings,
            experience the divine perspective,
            and let Krishna's Mirror guide you.
          </p>

          <button
            className="order-cta"
            onClick={scrollToForm}
          >
            🛒 Order Your Book →
          </button>

        </div>


        {/* CENTER BOOK IMAGE */}

        <div className="hero-book">

          <img
            src={bookImage}
            alt="Krishna's Mirror Book"
            className="main-book-image"
          />

          <div className="book-platform"></div>

          

        </div>


        {/* RIGHT OFFERS */}

        <div className="offers-container">

          <div className="section-heading">
            <span></span>
            <h2>Our Offers</h2>
            <span></span>
          </div>

          <div className="offers-grid">

            {offers.map((offer) => (

              <div
                key={offer.id}
                className={`offer-card ${
                  formData.offer === offer.id ? "active-offer" : ""
                } ${offer.id === "3+" ? "bulk-offer" : ""}`}
                onClick={() => selectOffer(offer.id)}
              >

                {offer.ribbon && (
                  <div
                    className={`offer-ribbon ${
                      offer.id === "3+" ? "red-ribbon" : ""
                    }`}
                  >
                    {offer.ribbon}
                  </div>
                )}

                <img
                  src={bookImage}
                  alt="Krishna's Mirror"
                  className="offer-book"
                />

                <div className="offer-details">

                  <h3>{offer.title}</h3>

                  <span className="offer-discount">
                    {offer.discount}
                  </span>

                  <p>{offer.description}</p>

                  <button
                    type="button"
                    className="choose-offer"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectOffer(offer.id);
                      scrollToForm();
                    }}
                  >
                    {formData.offer === offer.id
                      ? "Selected ✓"
                      : "Choose Offer"}
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>


      {/* =========================
          HOW IT WORKS
      ========================= */}

      <div className="how-it-works">

        <div className="section-heading process-heading">
          <span></span>
          <h2>How It Works</h2>
          <span></span>
        </div>

        <div className="steps-container">

          <div className="process-step">
            <div className="step-icon">☝</div>
            <h3>1. Choose</h3>
            <p>Select your preferred offer.</p>
          </div>

          <div className="step-arrow">➜</div>

          <div className="process-step">
            <div className="step-icon">▤</div>
            <h3>2. Fill</h3>
            <p>Provide your contact and delivery details.</p>
          </div>

          <div className="step-arrow">➜</div>

          <div className="process-step">
            <div className="step-icon">☏</div>
            <h3>3. We Contact</h3>
            <p>Our team will reach you via WhatsApp or phone.</p>
          </div>

          <div className="step-arrow">➜</div>

          <div className="process-step">
            <div className="step-icon">♢</div>
            <h3>4. Confirm</h3>
            <p>Verify your order and payment.</p>
          </div>

          <div className="step-arrow">➜</div>

          <div className="process-step">
            <div className="step-icon">🚚</div>
            <h3>5. Get It Delivered</h3>
            <p>Receive Krishna's Mirror at your doorstep.</p>
          </div>

        </div>

      </div>


      {/* =========================
          ORDER FORM
      ========================= */}

      <div
        className="order-form-wrapper"
        id="order-form"
      >

        <div className="form-title">
          <span>♧</span>
          Order Form
        </div>


        <div className="form-layout">

          {/* LEFT QUOTE */}

          <div className="form-quote">

            <p>
              "A book that
              brings peace,
              clarity and devotion
              into your life..."
            </p>

            <div className="gold-divider">
              <span></span>
              <b>✥</b>
              <span></span>
            </div>

            

          </div>


          {/* RIGHT FORM */}

          <form
            className="customer-form"
            onSubmit={handleSubmit}
            noValidate
          >

            <div className="form-grid">


              {/* FULL NAME */}

              <div className="form-field">

                <label>
                  👤 Full Name <span>*</span>
                </label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />

                <ErrorMessage name="fullName" />

              </div>


              {/* MOBILE NUMBER */}

              <div className="form-field">

                <label>
                  📞 Mobile Number <span>*</span>
                </label>

                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter your mobile number"
                  value={formData.mobile}
                  onChange={handleChange}
                  maxLength="10"
                  required
                />

                <ErrorMessage name="mobile" />

              </div>


              {/* WHATSAPP NUMBER */}

              <div className="form-field">

                <label>
                  🟢 WhatsApp Number <span>*</span>
                </label>

                <input
                  type="tel"
                  name="whatsapp"
                  placeholder="Enter your WhatsApp number"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  maxLength="10"
                  required
                />

                <ErrorMessage name="whatsapp" />

              </div>


              {/* EMAIL */}

              <div className="form-field">

                <label>
                  ✉ Email Address 
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <ErrorMessage name="email" />

              </div>


              {/* SELECTED OFFER */}

              <div className="form-field full-width">

                <label>
                  📖 Selected Offer <span>*</span>
                </label>

                <select
                  name="offer"
                  value={formData.offer}
                  onChange={(e) => selectOffer(e.target.value)}
                >

                  <option value="1">
                    1 Book – Regular Price
                  </option>

                  <option value="2">
                    2 Books – Save 20%
                  </option>

                  <option value="3+">
                    3+ Books – Save 30%
                  </option>

                </select>

              </div>


              {/* QUANTITY - ONLY FOR 3+ OFFER */}

              {formData.offer === "3+" && (

                <div className="form-field full-width">

                  <label>
                    📚 Number of Books <span>*</span>
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    placeholder="Enter quantity (minimum 3)"
                    value={formData.quantity}
                    onChange={handleChange}
                  />

                  <ErrorMessage name="quantity" />

                </div>

              )}


              {/* DELIVERY ADDRESS */}

              <div className="form-field full-width">

                <label>
                  📍 Delivery Address <span>*</span>
                </label>

                <textarea
                  name="address"
                  rows="3"
                  placeholder="Enter your complete delivery address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />

                <ErrorMessage name="address" />

              </div>


              {/* CITY */}

              <div className="form-field">

                <label>
                  🏢 City <span>*</span>
                </label>

                <input
                  type="text"
                  name="city"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />

                <ErrorMessage name="city" />

              </div>


              {/* STATE */}

              <div className="form-field">

                <label>
                  📍 State <span>*</span>
                </label>

                <input
                  type="text"
                  name="state"
                  placeholder="Enter state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />

                <ErrorMessage name="state" />

              </div>


              {/* PIN CODE */}

              <div className="form-field">

                <label>
                  📮 PIN Code <span>*</span>
                </label>

                <input
                  type="tel"
                  name="pincode"
                  placeholder="Enter PIN code"
                  value={formData.pincode}
                  onChange={handleChange}
                  maxLength="6"
                />

                <ErrorMessage name="pincode" />

              </div>

            </div>


            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="submit-order"
            >
              ➤ Submit Order
            </button>

          </form>

        </div>

      </div>


      {/* =========================
          SUCCESS MESSAGE
      ========================= */}

      {submitted && (

        <div
          className="confirmation-message"
          id="order-success"
        >

          <div className="success-icon">
            ✓
          </div>

          <div>

            <h2>
              You're just one step away!
            </h2>

            <p>
              Thank you for choosing Krishna's Mirror.
              Our team will contact you shortly via
              WhatsApp or phone to confirm your order
              and payment.
            </p>

          </div>

          

        </div>

      )}

    </section>

  );

}

export default OrderNow;
