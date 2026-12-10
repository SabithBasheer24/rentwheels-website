import { useState, useEffect } from "react";
import { VEHICLES, BUSINESS } from "../data";
import { buildWhatsAppLink } from "../whatsapp";

const TOTAL_STEPS = 4;

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Luxury", value: "luxury" },
  { label: "Vans", value: "vans" },
  { label: "Cars", value: "cars" },
];

export default function Booking({ presetVehicle }) {
  const [step, setStep] = useState(1);
  const [activeFilter, setActiveFilter] = useState("all");

  const [form, setForm] = useState({
    vehicle: "",
    hireType: "",
    pickupDate: "",
    returnDate: "",
    pickupLocation: "",
    name: "",
    phone: "",
    notes: "",
  });

  // Connect vehicle selection from Fleet
  useEffect(() => {
    if (presetVehicle) {
      const selected = VEHICLES.find(
        (v) => v.name === presetVehicle
      );

      setForm((f) => ({
        ...f,
        vehicle: presetVehicle,
      }));

      if (selected?.category) {
        setActiveFilter(selected.category);
      }

      setStep(1);
    }
  }, [presetVehicle]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  const filteredVehicles =
    activeFilter === "all"
      ? VEHICLES
      : VEHICLES.filter(
          (v) => v.category === activeFilter
        );

  function validate() {
    if (step === 1 && !form.vehicle)
      return "Please select a vehicle.";

    if (step === 2 && !form.hireType)
      return "Please choose your hire type.";

    if (step === 4 && (!form.name || !form.phone))
      return "Please enter your name and phone number.";

    return null;
  }

  function next() {
    const error = validate();

    if (error) {
      alert(error);
      return;
    }

    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 1));
  }

  function buildMessage() {
    return [
      `Booking request — ${BUSINESS.name}`,
      "",
      `Vehicle: ${form.vehicle}`,
      `Hire type: ${form.hireType}`,
      `Pickup date: ${form.pickupDate || "not set"}`,
      `Return date: ${form.returnDate || "not set"}`,
      `Pickup location: ${form.pickupLocation || "not set"}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Notes: ${form.notes || "-"}`,
      "",
      "Sent from the website.",
    ].join("\n");
  }

  function handleSend(e) {
    const error = validate();

    if (error) {
      e.preventDefault();
      alert(error);
    }
  }

  return (
    <section id="book" className="booking">

      <p className="eyebrow">
        <span className="bar" />
        BOOKING REQUEST
      </p>

      <h2 className="section-title">
        BOOK YOUR <span className="accent">RIDE</span>
      </h2>

      <p className="section-sub">
        Just a few details and you're ready to book.
      </p>

      <div className="booking-card">

        {/* Progress */}
        <div className="step-progress">
          <span>Step {step} / {TOTAL_STEPS}</span>

          <div className="step-bar">
            <span style={{
              width: `${(step / TOTAL_STEPS) * 100}%`
            }} />
          </div>
        </div>

        {/* STEP 1 - VEHICLE */}
        {step === 1 && (
          <div className="step">

            <h3>Select your vehicle</h3>

            <p className="step-hint">
              Choose a category and select your preferred vehicle.
            </p>

            {/* Category Filters */}
            <div className="booking-filters">
              {FILTERS.map((filter) => {
                const count =
                  filter.value === "all"
                    ? VEHICLES.length
                    : VEHICLES.filter(
                        (v) => v.category === filter.value
                      ).length;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    className={`booking-filter ${
                      activeFilter === filter.value ? "active" : ""
                    }`}
                    onClick={() => setActiveFilter(filter.value)}
                  >
                    {filter.label}
                    <span>{count}</span>
                  </button>
                );
              })}
            </div>

            {/* Vehicle Selection */}
            <div className="booking-vehicles">

              {filteredVehicles.map((v) => (
                <button
                  type="button"
                  key={v.id}
                  className={`booking-vehicle ${
                    form.vehicle === v.name ? "selected" : ""
                  }`}
                  onClick={() => update("vehicle", v.name)}
                >
                  <img src={v.image} alt={v.name} />

                  <div className="booking-vehicle-info">
                    <strong>{v.name}</strong>
                    <span>{v.badge}</span>
                  </div>

                  <span className="booking-check">
                    {form.vehicle === v.name ? "✓" : ""}
                  </span>
                </button>
              ))}

              <button
                type="button"
                className={`booking-vehicle not-sure ${
                  form.vehicle === "Not sure — please recommend one"
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  update("vehicle", "Not sure — please recommend one")
                }
              >
                <div className="booking-vehicle-info">
                  <strong>Not sure?</strong>
                  <span>Let us recommend a vehicle.</span>
                </div>

                <span className="booking-check">
                  {form.vehicle === "Not sure — please recommend one"
                    ? "✓"
                    : ""}
                </span>
              </button>

            </div>
          </div>
        )}

        {/* STEP 2 - HIRE TYPE */}
        {step === 2 && (
          <div className="step">

            <h3>Choose your hire type</h3>

            <p className="step-hint">
              How would you like to travel?
            </p>

            <div className="option-list">

              {["Self drive", "With a driver"].map((opt) => (
                <label className="option-card" key={opt}>
                  <input
                    type="radio"
                    name="hireType"
                    value={opt}
                    checked={form.hireType === opt}
                    onChange={(e) =>
                      update("hireType", e.target.value)
                    }
                  />

                  <div>
                    <strong>{opt}</strong>
                    <p>
                      {opt === "Self drive"
                        ? "Take the keys and drive yourself."
                        : "Sit back and enjoy the journey."}
                    </p>
                  </div>
                </label>
              ))}

            </div>
          </div>
        )}

        {/* STEP 3 - DATE AND LOCATION */}
        {step === 3 && (
          <div className="step">

            <h3>Trip details</h3>

            <p className="step-hint">
              When and where do you need the vehicle?
            </p>

            <label className="field">
              Pickup date
              <input
                type="date"
                value={form.pickupDate}
                onChange={(e) =>
                  update("pickupDate", e.target.value)
                }
              />
            </label>

            <label className="field">
              Return date
              <input
                type="date"
                value={form.returnDate}
                onChange={(e) =>
                  update("returnDate", e.target.value)
                }
              />
            </label>

            <label className="field">
              Pickup location
              <input
                type="text"
                placeholder="e.g. Kurunegala, Airport..."
                value={form.pickupLocation}
                onChange={(e) =>
                  update("pickupLocation", e.target.value)
                }
              />
            </label>

          </div>
        )}

        {/* STEP 4 - CONTACT */}
        {step === 4 && (
          <div className="step">

            <h3>Your details</h3>

            <p className="step-hint">
              Where can we reach you?
            </p>

            <label className="field">
              Your name
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) =>
                  update("name", e.target.value)
                }
              />
            </label>

            <label className="field">
              Phone number
              <input
                type="tel"
                placeholder="07X XXX XXXX"
                value={form.phone}
                onChange={(e) =>
                  update("phone", e.target.value)
                }
              />
            </label>

            <label className="field">
              Additional notes
              <textarea
                placeholder="Anything else we should know?"
                value={form.notes}
                onChange={(e) =>
                  update("notes", e.target.value)
                }
              />
            </label>

            <div className="summary">
              <strong>Booking summary</strong>
              <br />
              Vehicle: {form.vehicle}
              <br />
              Hire type: {form.hireType}
              <br />
              Pickup: {form.pickupDate || "—"}
              <br />
              Return: {form.returnDate || "—"}
              <br />
              Location: {form.pickupLocation || "—"}
            </div>

          </div>
        )}

        {/* NAVIGATION */}
        <div className="step-actions">

          {step > 1 && (
            <button
              className="btn btn-ghost"
              onClick={back}
            >
              ← Back
            </button>
          )}

          {step < TOTAL_STEPS && (
            <button
              className="btn btn-primary"
              onClick={next}
            >
              Continue →
            </button>
          )}

          {step === TOTAL_STEPS && (
            <a
              className="btn btn-whatsapp"
              href={buildWhatsAppLink(buildMessage())}
              target="_blank"
              rel="noreferrer"
              onClick={handleSend}
            >
              💬 Send on WhatsApp
            </a>
          )}

        </div>

      </div>
    </section>
  );
}