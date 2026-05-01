export declare const RoomStatus: {
    readonly WAITING: "WAITING";
    readonly ACTIVE: "ACTIVE";
    readonly JUDGING: "JUDGING";
    readonly FINISHED: "FINISHED";
};
export type RoomStatus = (typeof RoomStatus)[keyof typeof RoomStatus];
