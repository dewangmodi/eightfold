import { ParkingLot } from "./ParkingLot.ts";
import { Bus, Car, Motorcycle } from "./vehicles.ts";

const manager = new ParkingLot();

manager.addFloor(0, { S: 2, M: 1, L: 0 }); // Floor 0: 50 small, 30 medium, 10 large spots

manager.addFloor(1, { S: 1, M: 0, L: 1 }); // Floor 1: 40 small, 30 medium, 10 large spots

const v1 = new Motorcycle("ABC-123");

const spotId = manager.parkVehicle(v1);
console.log("V1 parked at ", spotId);

const car = new Car("XYZ-789");
const carSpot = manager.parkVehicle(car);
console.log("V2 at ", carSpot);

const outcome = manager.isSpotAvailable("L");
console.log("Bus size available", outcome);

const vehicle = manager.retrieveVehicle("XYZ-789");
console.log("Vehicle , ", vehicle);

const v3 = new Bus("v3");
console.log("Bus parked at (expecting floor 1) : ", manager.parkVehicle(v3));

console.log("Spot available? expecting false ", manager.isSpotAvailable("L"));

const v4 = new Bus("v4");
console.log("Parked at : expecting null ", manager.parkVehicle(v4));

console.log("Removing : ", manager.retrieveVehicle("v3"));
