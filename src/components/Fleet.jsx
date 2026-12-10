import { useState } from "react";
import { VEHICLES } from "../data";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Luxury", value: "luxury" },
  { label: "Vans", value: "vans" },
  { label: "Cars", value: "cars" },
];

function VehicleCard({ vehicle, onSelectVehicle }) {
  return (
    <div className="vehicle-card">
      <div className="vehicle-photo">
        <span className="vehicle-badge">{vehicle.badge}</span>
        <img src={vehicle.image} alt={vehicle.name} />
      </div>

      <div className="vehicle-body">
        <h3>{vehicle.name}</h3>

        <p>{vehicle.tagline}</p>

        <div className="specs">
          {vehicle.specs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>

        <a
          className="btn btn-primary btn-sm"
          href="#book"
          onClick={() => onSelectVehicle(vehicle.name)}
        >
          Book now →
        </a>
      </div>
    </div>
  );
}

export default function Fleet({ onSelectVehicle }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredVehicles =
    activeFilter === "all"
      ? VEHICLES
      : VEHICLES.filter(
          (vehicle) => vehicle.category === activeFilter
        );

  return (
    <section id="fleet" className="fleet">

      <p className="eyebrow">
        <span className="bar"></span>
        THE FLEET · {VEHICLES.length} ON SITE
      </p>

      <h2 className="section-title">
        PICK YOUR <span className="accent">RIDE</span>
      </h2>

      <p className="section-sub">
        A hatch for town, a van for the whole family, a hybrid for distance.
        Every vehicle is cleaned and checked before it leaves the yard.
      </p>

      {/* Fleet Filters */}
      <div className="fleet-filters" role="group" aria-label="Filter vehicles">
        {FILTERS.map((filter) => {
          const count =
            filter.value === "all"
              ? VEHICLES.length
              : VEHICLES.filter(
                  (vehicle) => vehicle.category === filter.value
                ).length;

          return (
            <button
              key={filter.value}
              type="button"
              className={`fleet-filter ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
              aria-pressed={activeFilter === filter.value}
            >
              {filter.label}
              <span className="filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Vehicle Cards */}
      <div className="fleet-scroll" key={activeFilter}>
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelectVehicle={onSelectVehicle}
            />
          ))
        ) : (
          <p className="fleet-empty">
            No vehicles available in this category.
          </p>
        )}
      </div>

      <p className="swipe-hint">
        → swipe for more
      </p>

    </section>
  );
}