
import { useMemo } from "react";
import type { ChangeEvent } from "react";

import {
    Location01Icon,
    Search01Icon,
} from "hugeicons-react";

import {
    useAppDispatch,
    useAppSelector,
} from "../../hooks/reduxHooks";

import {
    setSearchQuery,
    selectDestination,
    clearDestination,
} from "../../features/destination/destinationSlice";

function DestinationSearch() {
    const dispatch = useAppDispatch();

    const {
        destinations,
        searchQuery,
        selectedDestination,
    } = useAppSelector((state) => state.destination);

    // Filter destinations based on search query
    const filteredDestinations = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) {
            return [];
        }

        return destinations.filter((destination) => {
            return (
                destination.city.toLowerCase().includes(query) ||
                destination.country.toLowerCase().includes(query) ||
                destination.airportCode.toLowerCase().includes(query)
            );
        });
    }, [destinations, searchQuery]);

    const handleSearchChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        if (selectedDestination) {
            dispatch(clearDestination());
        }

        dispatch(setSearchQuery(event.target.value));
    };

    const handleDestinationSelect = (
        destination: (typeof destinations)[number]
    ) => {
        dispatch(selectDestination(destination));
    };

    const handleClearDestination = () => {
        dispatch(clearDestination());
    };

    return (
        <div className="relative w-full">

            {/* Search Input */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

                <Location01Icon
                    size={22}
                    color="#2563eb"
                />

                <div className="min-w-0 flex-1">

                    <label
                        htmlFor="destination-search"
                        className="mb-1 block text-xs font-semibold text-slate-500"
                    >
                        WHERE TO?
                    </label>

                    <input
                        id="destination-search"
                        type="text"
                        value={
                            selectedDestination
                                ? `${selectedDestination.city}, ${selectedDestination.country}`
                                : searchQuery
                        }
                        onChange={handleSearchChange}
                        placeholder="Search city or country"
                        className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                    />

                </div>

                {selectedDestination && (
                    <button
                        type="button"
                        onClick={handleClearDestination}
                        className="rounded-md px-2 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-red-500"
                        aria-label="Clear destination"
                    >
                        Clear
                    </button>
                )}

            </div>

            {/* Search Results */}
            {searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">

                    {filteredDestinations.length > 0 ? (
                        <>

                            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Available destinations
                            </p>

                            {filteredDestinations.map((destination) => (
                                <button
                                    key={destination.id}
                                    type="button"
                                    onClick={() =>
                                        handleDestinationSelect(destination)
                                    }
                                    className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-blue-50"
                                >

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                        <Location01Icon size={20} />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <p className="text-sm font-semibold text-slate-900">
                                            {destination.city}
                                        </p>

                                        <p className="text-xs text-slate-500">
                                            {destination.country} · {destination.airportCode}
                                        </p>

                                    </div>

                                    <span className="text-xs text-slate-400">
                                        Select
                                    </span>

                                </button>
                            ))}

                        </>
                    ) : (

                        <div className="px-4 py-8 text-center">

                            <Search01Icon
                                size={28}
                                color="#94a3b8"
                                className="mx-auto mb-2"
                            />

                            <p className="text-sm font-semibold text-slate-700">
                                No destinations found
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                                Try searching another city or country.
                            </p>

                        </div>

                    )}

                </div>
            )}

        </div>
    );
}

export default DestinationSearch;