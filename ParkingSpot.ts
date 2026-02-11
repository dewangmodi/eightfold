import { Vehicle } from "./Vehicle.ts";

export class ParkingSpot {
    spotId: string;
    _type: string;
    parkedVehicle?: Vehicle | null;

    constructor(id: string, _type: string) {
        this._type = _type;
        this.spotId = id;
    }

    parkVehicle(vehicle: Vehicle) {
        if (this.parkedVehicle) {
            throw new Error(`A  vehicle is already parked`);
        }
        this.parkedVehicle = vehicle;
        vehicle.markEntryTime(Date.now());
    }

    getFloor() {
        return Number(this.spotId.split("-")[0]);
    }

    clear() {
        const vehicle = this.parkedVehicle;
        this.parkedVehicle = null;
        return vehicle;
    }
}
