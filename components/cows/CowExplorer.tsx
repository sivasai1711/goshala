"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { CowCard } from "@/components/cards/CowCard";
import { ageGroups, cowBreeds, healthStatuses } from "@/data/cows";
import type { AgeGroup, Cow, CowHealthStatus } from "@/types";

interface CowExplorerProps {
  cows: Cow[];
}

export function CowExplorer({ cows }: CowExplorerProps) {
  const [query, setQuery] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup | "All">("All");
  const [breed, setBreed] = useState("All");
  const [health, setHealth] = useState<CowHealthStatus | "All">("All");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return cows.filter((cow) => {
      const matchesQuery =
        normalized.length === 0 ||
        [cow.name, cow.breed, cow.story, cow.personality, cow.ageLabel]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      const matchesAge = ageGroup === "All" || cow.ageGroup === ageGroup;
      const matchesBreed = breed === "All" || cow.breed === breed;
      const matchesHealth = health === "All" || cow.healthStatus === health;
      return matchesQuery && matchesAge && matchesBreed && matchesHealth;
    });
  }, [ageGroup, breed, cows, health, query]);

  const hasFilters = query !== "" || ageGroup !== "All" || breed !== "All" || health !== "All";

  const reset = () => {
    setQuery("");
    setAgeGroup("All");
    setBreed("All");
    setHealth("All");
  };

  return (
    <>
      <div className="explore-toolbar">
        <div className="search-field">
          <label className="filter-label" htmlFor="cow-search">
            Search by name or story
          </label>
          <Search className="search-field__icon" aria-hidden="true" />
          <input
            id="cow-search"
            type="search"
            className="input"
            placeholder="Try “Nandini” or “senior”"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="search-field">
          <label className="filter-label" htmlFor="cow-age">
            Age group
          </label>
          <select
            id="cow-age"
            className="select"
            value={ageGroup}
            onChange={(event) => setAgeGroup(event.target.value as AgeGroup | "All")}
          >
            <option value="All">All ages</option>
            {ageGroups.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </div>

        <div className="search-field">
          <label className="filter-label" htmlFor="cow-breed">
            Breed
          </label>
          <select
            id="cow-breed"
            className="select"
            value={breed}
            onChange={(event) => setBreed(event.target.value)}
          >
            <option value="All">All breeds</option>
            {cowBreeds.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="search-field">
          <label className="filter-label" htmlFor="cow-health">
            Health status
          </label>
          <select
            id="cow-health"
            className="select"
            value={health}
            onChange={(event) => setHealth(event.target.value as CowHealthStatus | "All")}
          >
            <option value="All">All statuses</option>
            {healthStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="toolbar-reset" onClick={reset} disabled={!hasFilters}>
          <SlidersHorizontal aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="results-row">
        <p>
          <strong>{filtered.length}</strong> {filtered.length === 1 ? "cow" : "cows"} in the herd
          {hasFilters ? " match your filters" : " — each with a name, a history and a monthly care plan"}
        </p>
        {hasFilters ? (
          <button type="button" className="icon-link" onClick={reset}>
            <X aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
            Clear all filters
          </button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <div className="card-grid card-grid--3">
          {filtered.map((cow) => (
            <CowCard key={cow.slug} cow={cow} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search aria-hidden="true" />
          <h3>No cows match that combination</h3>
          <p>
            Try a different age group or breed, or clear the filters. If you are looking for a
            particular rescued cow, contact us and we will check our records.
          </p>
          <button type="button" className="btn btn--secondary btn--sm" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}