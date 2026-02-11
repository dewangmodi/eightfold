export class Vehicle {
    licensePlate: string;
    entryTime?: number;

    constructor(licensePlate: string) {
        this.licensePlate = licensePlate;
    }

    park(entryTime: number) {
        if (this.entryTime !== undefined) {
            throw new Error(`Vehicle ${this.licensePlate} is already parked`);
        }
        this.entryTime = entryTime;
    }

    getSize(): string {
        throw new Error(`Unimplemented`);
    }

    markEntryTime(parkTime: number) {
        if (this.entryTime) {
            throw new Error(`A parking time already exists`);
        }
        this.entryTime = parkTime;
    }
}
