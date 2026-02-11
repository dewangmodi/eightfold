import { SIZE_TO_INDEX_MAP, SIZES } from "./constants.ts";
import { ParkingFloor } from "./ParkingFloor.ts";
import { ParkingSpot } from "./ParkingSpot.ts";
import { Vehicle } from "./Vehicle.ts";

export class ParkingLot {
    floors: ParkingFloor[];
    vehicleToSpotMap: { [key: string]: ParkingSpot };
    // map from spot size to floors having a free spot of size
    freeSpotSizeToFloorMap: { [key: string]: { [key: string]: boolean } };

    constructor() {
        this.floors = [];
        this.vehicleToSpotMap = {};
        this.freeSpotSizeToFloorMap = {};
        SIZES.forEach((spotSize) => {
            this.freeSpotSizeToFloorMap[spotSize] = {};
        });
    }

    addFloor(floorNumber: number, spotCounts: { [key: string]: number }) {
        if (this.floors[floorNumber]) {
            throw new Error(`Floor with number ${floorNumber} already exists`);
        }
        if (floorNumber < 0) {
            throw new Error(`Invalid floor number ${floorNumber}`);
        }
        // assuming that floor numbers consecutive isn't necessary
        this.floors[floorNumber] = new ParkingFloor(floorNumber, spotCounts);
        for (const [spotSize, spotCount] of Object.entries(spotCounts)) {
            if (spotCount > 0) {
                this.freeSpotSizeToFloorMap[spotSize][String(floorNumber)] =
                    true;
            }
        }
    }

    parkVehicle(vehicle: Vehicle): string | null {
        const vehicleSize = vehicle.getSize();
        const vehicleSizeIndex = SIZE_TO_INDEX_MAP[vehicleSize];
        for (
            let sizeIndex = vehicleSizeIndex;
            sizeIndex < SIZES.length;
            sizeIndex++
        ) {
            const spotSizeToCheck = SIZES[sizeIndex];
            if (
                Object.values(this.freeSpotSizeToFloorMap[spotSizeToCheck])
                    .length
            ) {
                // JS object doesn't sort but keeps insert order, but C++ set sorts
                const floorIndex = Object.keys(
                    this.freeSpotSizeToFloorMap[spotSizeToCheck],
                )[0];
                const floor = this.floors[Number(floorIndex)];
                const { spot, isFreeSpotLeft } = floor.parkVehicle(
                    vehicle,
                    spotSizeToCheck,
                );
                if (!isFreeSpotLeft) {
                    delete this.freeSpotSizeToFloorMap[spotSizeToCheck][
                        floorIndex
                    ];
                }
                this.vehicleToSpotMap[vehicle.licensePlate] = spot;
                return spot.spotId;
            }
        }
        return null;
    }

    retrieveVehicle(licensePlate: string) {
        const spot = this.vehicleToSpotMap[licensePlate];
        if (!spot) {
            throw new Error(`Vehicle not parked`);
        }
        const vehicle = spot.clear();
        const floorNumber = spot.getFloor();
        this.floors[floorNumber].clearSpot(spot);
        this.freeSpotSizeToFloorMap[spot._type][String(floorNumber)] = true;
        delete this.vehicleToSpotMap[licensePlate];
        return vehicle;
    }

    isSpotAvailable(vehicleSize: string) {
        const vehicleSizeIndex = SIZE_TO_INDEX_MAP[vehicleSize];
        for (
            let spotSizeIndex = vehicleSizeIndex;
            spotSizeIndex < SIZES.length;
            spotSizeIndex++
        ) {
            const spotSizeToCheck = SIZES[spotSizeIndex];
            if (
                Object.values(this.freeSpotSizeToFloorMap[spotSizeToCheck])
                    .length
            ) {
                return true;
            }
        }
        return false;
    }

    getAvailableSpots(vehicleSize: string) {
        let allAvailableSpots: ParkingSpot[] = [];
        const vehicleSizeIndex = SIZE_TO_INDEX_MAP[vehicleSize];
        for (
            let spotSizeIndex = vehicleSizeIndex;
            spotSizeIndex < SIZES.length;
            spotSizeIndex++
        ) {
            const spotSizeToCheck = SIZES[spotSizeIndex];
            Object.keys(this.freeSpotSizeToFloorMap[spotSizeToCheck]).forEach(
                (floorNumber) => {
                    const floor = this.floors[Number(floorNumber)];
                    allAvailableSpots = allAvailableSpots.concat(
                        floor.getAvailableSpots(spotSizeToCheck),
                    );
                },
            );
        }
        return false;
    }
}
