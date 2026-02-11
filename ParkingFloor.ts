import { ParkingSpot } from "./ParkingSpot.ts";
import { Vehicle } from "./Vehicle.ts";

export class ParkingFloor {
    floorNumber: number;
    spotsByType: { [key: string]: ParkingSpot[] };
    // map for free spots
    freeSpotsByType: { [key: string]: { [key: string]: ParkingSpot } };

    constructor(floorNumber: number, spotCounts: { [key: string]: number }) {
        this.floorNumber = floorNumber;
        this.spotsByType = {};
        this.freeSpotsByType = {};
        for (const [spotSize, freeSpotCount] of Object.entries(spotCounts)) {
            this.spotsByType[spotSize] = [];
            this.freeSpotsByType[spotSize] = {};
            for (let i = 0; i < freeSpotCount; i++) {
                const spotId = `${floorNumber}-${spotSize}-${i}`;
                const newSpot = new ParkingSpot(spotId, spotSize);
                this.spotsByType[spotSize].push(newSpot);
                this.freeSpotsByType[spotSize][spotId] = newSpot;
            }
        }
    }

    parkVehicle(
        vehicle: Vehicle,
        spotSize: string,
    ): { spot: ParkingSpot; isFreeSpotLeft: boolean } {
        const spotId = Object.keys(this.freeSpotsByType[spotSize])[0];
        const spot = this.freeSpotsByType[spotSize][spotId];
        delete this.freeSpotsByType[spotSize][spotId];
        spot.parkVehicle(vehicle);
        const isFreeSpotLeft =
            Object.keys(this.freeSpotsByType[spot._type]).length !== 0;
        return { spot, isFreeSpotLeft };
    }

    clearSpot(spot: ParkingSpot) {
        const spotSize = spot._type;
        this.freeSpotsByType[spotSize][spot.spotId] = spot;
    }

    getAvailableSpots(spotSize: string) {
        return Object.values(this.freeSpotsByType[spotSize]);
    }
}
