import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RoomModel = runtime.Types.Result.DefaultSelection<Prisma.$RoomPayload>;
export type AggregateRoom = {
    _count: RoomCountAggregateOutputType | null;
    _avg: RoomAvgAggregateOutputType | null;
    _sum: RoomSumAggregateOutputType | null;
    _min: RoomMinAggregateOutputType | null;
    _max: RoomMaxAggregateOutputType | null;
};
export type RoomAvgAggregateOutputType = {
    topicId: number | null;
};
export type RoomSumAggregateOutputType = {
    topicId: number | null;
};
export type RoomMinAggregateOutputType = {
    id: string | null;
    status: $Enums.RoomStatus | null;
    topicId: number | null;
    createdAt: Date | null;
    player1Id: string | null;
    player2Id: string | null;
};
export type RoomMaxAggregateOutputType = {
    id: string | null;
    status: $Enums.RoomStatus | null;
    topicId: number | null;
    createdAt: Date | null;
    player1Id: string | null;
    player2Id: string | null;
};
export type RoomCountAggregateOutputType = {
    id: number;
    status: number;
    topicId: number;
    createdAt: number;
    player1Id: number;
    player2Id: number;
    _all: number;
};
export type RoomAvgAggregateInputType = {
    topicId?: true;
};
export type RoomSumAggregateInputType = {
    topicId?: true;
};
export type RoomMinAggregateInputType = {
    id?: true;
    status?: true;
    topicId?: true;
    createdAt?: true;
    player1Id?: true;
    player2Id?: true;
};
export type RoomMaxAggregateInputType = {
    id?: true;
    status?: true;
    topicId?: true;
    createdAt?: true;
    player1Id?: true;
    player2Id?: true;
};
export type RoomCountAggregateInputType = {
    id?: true;
    status?: true;
    topicId?: true;
    createdAt?: true;
    player1Id?: true;
    player2Id?: true;
    _all?: true;
};
export type RoomAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomWhereInput;
    orderBy?: Prisma.RoomOrderByWithRelationInput | Prisma.RoomOrderByWithRelationInput[];
    cursor?: Prisma.RoomWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RoomCountAggregateInputType;
    _avg?: RoomAvgAggregateInputType;
    _sum?: RoomSumAggregateInputType;
    _min?: RoomMinAggregateInputType;
    _max?: RoomMaxAggregateInputType;
};
export type GetRoomAggregateType<T extends RoomAggregateArgs> = {
    [P in keyof T & keyof AggregateRoom]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRoom[P]> : Prisma.GetScalarType<T[P], AggregateRoom[P]>;
};
export type RoomGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomWhereInput;
    orderBy?: Prisma.RoomOrderByWithAggregationInput | Prisma.RoomOrderByWithAggregationInput[];
    by: Prisma.RoomScalarFieldEnum[] | Prisma.RoomScalarFieldEnum;
    having?: Prisma.RoomScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RoomCountAggregateInputType | true;
    _avg?: RoomAvgAggregateInputType;
    _sum?: RoomSumAggregateInputType;
    _min?: RoomMinAggregateInputType;
    _max?: RoomMaxAggregateInputType;
};
export type RoomGroupByOutputType = {
    id: string;
    status: $Enums.RoomStatus;
    topicId: number;
    createdAt: Date;
    player1Id: string;
    player2Id: string | null;
    _count: RoomCountAggregateOutputType | null;
    _avg: RoomAvgAggregateOutputType | null;
    _sum: RoomSumAggregateOutputType | null;
    _min: RoomMinAggregateOutputType | null;
    _max: RoomMaxAggregateOutputType | null;
};
export type GetRoomGroupByPayload<T extends RoomGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RoomGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RoomGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RoomGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RoomGroupByOutputType[P]>;
}>>;
export type RoomWhereInput = {
    AND?: Prisma.RoomWhereInput | Prisma.RoomWhereInput[];
    OR?: Prisma.RoomWhereInput[];
    NOT?: Prisma.RoomWhereInput | Prisma.RoomWhereInput[];
    id?: Prisma.StringFilter<"Room"> | string;
    status?: Prisma.EnumRoomStatusFilter<"Room"> | $Enums.RoomStatus;
    topicId?: Prisma.IntFilter<"Room"> | number;
    createdAt?: Prisma.DateTimeFilter<"Room"> | Date | string;
    player1Id?: Prisma.StringFilter<"Room"> | string;
    player2Id?: Prisma.StringNullableFilter<"Room"> | string | null;
    player1?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    player2?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    messages?: Prisma.MessageListRelationFilter;
    votes?: Prisma.VoteListRelationFilter;
};
export type RoomOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    topicId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    player1Id?: Prisma.SortOrder;
    player2Id?: Prisma.SortOrderInput | Prisma.SortOrder;
    player1?: Prisma.UserOrderByWithRelationInput;
    player2?: Prisma.UserOrderByWithRelationInput;
    messages?: Prisma.MessageOrderByRelationAggregateInput;
    votes?: Prisma.VoteOrderByRelationAggregateInput;
};
export type RoomWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RoomWhereInput | Prisma.RoomWhereInput[];
    OR?: Prisma.RoomWhereInput[];
    NOT?: Prisma.RoomWhereInput | Prisma.RoomWhereInput[];
    status?: Prisma.EnumRoomStatusFilter<"Room"> | $Enums.RoomStatus;
    topicId?: Prisma.IntFilter<"Room"> | number;
    createdAt?: Prisma.DateTimeFilter<"Room"> | Date | string;
    player1Id?: Prisma.StringFilter<"Room"> | string;
    player2Id?: Prisma.StringNullableFilter<"Room"> | string | null;
    player1?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    player2?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    messages?: Prisma.MessageListRelationFilter;
    votes?: Prisma.VoteListRelationFilter;
}, "id">;
export type RoomOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    topicId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    player1Id?: Prisma.SortOrder;
    player2Id?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.RoomCountOrderByAggregateInput;
    _avg?: Prisma.RoomAvgOrderByAggregateInput;
    _max?: Prisma.RoomMaxOrderByAggregateInput;
    _min?: Prisma.RoomMinOrderByAggregateInput;
    _sum?: Prisma.RoomSumOrderByAggregateInput;
};
export type RoomScalarWhereWithAggregatesInput = {
    AND?: Prisma.RoomScalarWhereWithAggregatesInput | Prisma.RoomScalarWhereWithAggregatesInput[];
    OR?: Prisma.RoomScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RoomScalarWhereWithAggregatesInput | Prisma.RoomScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Room"> | string;
    status?: Prisma.EnumRoomStatusWithAggregatesFilter<"Room"> | $Enums.RoomStatus;
    topicId?: Prisma.IntWithAggregatesFilter<"Room"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Room"> | Date | string;
    player1Id?: Prisma.StringWithAggregatesFilter<"Room"> | string;
    player2Id?: Prisma.StringNullableWithAggregatesFilter<"Room"> | string | null;
};
export type RoomCreateInput = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer1Input;
    player2?: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer2Input;
    messages?: Prisma.MessageCreateNestedManyWithoutRoomInput;
    votes?: Prisma.VoteCreateNestedManyWithoutRoomInput;
};
export type RoomUncheckedCreateInput = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1Id: string;
    player2Id?: string | null;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutRoomInput;
    votes?: Prisma.VoteUncheckedCreateNestedManyWithoutRoomInput;
};
export type RoomUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1?: Prisma.UserUpdateOneRequiredWithoutRoomsAsPlayer1NestedInput;
    player2?: Prisma.UserUpdateOneWithoutRoomsAsPlayer2NestedInput;
    messages?: Prisma.MessageUpdateManyWithoutRoomNestedInput;
    votes?: Prisma.VoteUpdateManyWithoutRoomNestedInput;
};
export type RoomUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1Id?: Prisma.StringFieldUpdateOperationsInput | string;
    player2Id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutRoomNestedInput;
    votes?: Prisma.VoteUncheckedUpdateManyWithoutRoomNestedInput;
};
export type RoomCreateManyInput = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1Id: string;
    player2Id?: string | null;
};
export type RoomUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1Id?: Prisma.StringFieldUpdateOperationsInput | string;
    player2Id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RoomListRelationFilter = {
    every?: Prisma.RoomWhereInput;
    some?: Prisma.RoomWhereInput;
    none?: Prisma.RoomWhereInput;
};
export type RoomOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RoomCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    topicId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    player1Id?: Prisma.SortOrder;
    player2Id?: Prisma.SortOrder;
};
export type RoomAvgOrderByAggregateInput = {
    topicId?: Prisma.SortOrder;
};
export type RoomMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    topicId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    player1Id?: Prisma.SortOrder;
    player2Id?: Prisma.SortOrder;
};
export type RoomMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    topicId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    player1Id?: Prisma.SortOrder;
    player2Id?: Prisma.SortOrder;
};
export type RoomSumOrderByAggregateInput = {
    topicId?: Prisma.SortOrder;
};
export type RoomScalarRelationFilter = {
    is?: Prisma.RoomWhereInput;
    isNot?: Prisma.RoomWhereInput;
};
export type RoomCreateNestedManyWithoutPlayer1Input = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer1Input, Prisma.RoomUncheckedCreateWithoutPlayer1Input> | Prisma.RoomCreateWithoutPlayer1Input[] | Prisma.RoomUncheckedCreateWithoutPlayer1Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer1Input | Prisma.RoomCreateOrConnectWithoutPlayer1Input[];
    createMany?: Prisma.RoomCreateManyPlayer1InputEnvelope;
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
};
export type RoomCreateNestedManyWithoutPlayer2Input = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer2Input, Prisma.RoomUncheckedCreateWithoutPlayer2Input> | Prisma.RoomCreateWithoutPlayer2Input[] | Prisma.RoomUncheckedCreateWithoutPlayer2Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer2Input | Prisma.RoomCreateOrConnectWithoutPlayer2Input[];
    createMany?: Prisma.RoomCreateManyPlayer2InputEnvelope;
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
};
export type RoomUncheckedCreateNestedManyWithoutPlayer1Input = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer1Input, Prisma.RoomUncheckedCreateWithoutPlayer1Input> | Prisma.RoomCreateWithoutPlayer1Input[] | Prisma.RoomUncheckedCreateWithoutPlayer1Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer1Input | Prisma.RoomCreateOrConnectWithoutPlayer1Input[];
    createMany?: Prisma.RoomCreateManyPlayer1InputEnvelope;
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
};
export type RoomUncheckedCreateNestedManyWithoutPlayer2Input = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer2Input, Prisma.RoomUncheckedCreateWithoutPlayer2Input> | Prisma.RoomCreateWithoutPlayer2Input[] | Prisma.RoomUncheckedCreateWithoutPlayer2Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer2Input | Prisma.RoomCreateOrConnectWithoutPlayer2Input[];
    createMany?: Prisma.RoomCreateManyPlayer2InputEnvelope;
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
};
export type RoomUpdateManyWithoutPlayer1NestedInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer1Input, Prisma.RoomUncheckedCreateWithoutPlayer1Input> | Prisma.RoomCreateWithoutPlayer1Input[] | Prisma.RoomUncheckedCreateWithoutPlayer1Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer1Input | Prisma.RoomCreateOrConnectWithoutPlayer1Input[];
    upsert?: Prisma.RoomUpsertWithWhereUniqueWithoutPlayer1Input | Prisma.RoomUpsertWithWhereUniqueWithoutPlayer1Input[];
    createMany?: Prisma.RoomCreateManyPlayer1InputEnvelope;
    set?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    disconnect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    delete?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    update?: Prisma.RoomUpdateWithWhereUniqueWithoutPlayer1Input | Prisma.RoomUpdateWithWhereUniqueWithoutPlayer1Input[];
    updateMany?: Prisma.RoomUpdateManyWithWhereWithoutPlayer1Input | Prisma.RoomUpdateManyWithWhereWithoutPlayer1Input[];
    deleteMany?: Prisma.RoomScalarWhereInput | Prisma.RoomScalarWhereInput[];
};
export type RoomUpdateManyWithoutPlayer2NestedInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer2Input, Prisma.RoomUncheckedCreateWithoutPlayer2Input> | Prisma.RoomCreateWithoutPlayer2Input[] | Prisma.RoomUncheckedCreateWithoutPlayer2Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer2Input | Prisma.RoomCreateOrConnectWithoutPlayer2Input[];
    upsert?: Prisma.RoomUpsertWithWhereUniqueWithoutPlayer2Input | Prisma.RoomUpsertWithWhereUniqueWithoutPlayer2Input[];
    createMany?: Prisma.RoomCreateManyPlayer2InputEnvelope;
    set?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    disconnect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    delete?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    update?: Prisma.RoomUpdateWithWhereUniqueWithoutPlayer2Input | Prisma.RoomUpdateWithWhereUniqueWithoutPlayer2Input[];
    updateMany?: Prisma.RoomUpdateManyWithWhereWithoutPlayer2Input | Prisma.RoomUpdateManyWithWhereWithoutPlayer2Input[];
    deleteMany?: Prisma.RoomScalarWhereInput | Prisma.RoomScalarWhereInput[];
};
export type RoomUncheckedUpdateManyWithoutPlayer1NestedInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer1Input, Prisma.RoomUncheckedCreateWithoutPlayer1Input> | Prisma.RoomCreateWithoutPlayer1Input[] | Prisma.RoomUncheckedCreateWithoutPlayer1Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer1Input | Prisma.RoomCreateOrConnectWithoutPlayer1Input[];
    upsert?: Prisma.RoomUpsertWithWhereUniqueWithoutPlayer1Input | Prisma.RoomUpsertWithWhereUniqueWithoutPlayer1Input[];
    createMany?: Prisma.RoomCreateManyPlayer1InputEnvelope;
    set?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    disconnect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    delete?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    update?: Prisma.RoomUpdateWithWhereUniqueWithoutPlayer1Input | Prisma.RoomUpdateWithWhereUniqueWithoutPlayer1Input[];
    updateMany?: Prisma.RoomUpdateManyWithWhereWithoutPlayer1Input | Prisma.RoomUpdateManyWithWhereWithoutPlayer1Input[];
    deleteMany?: Prisma.RoomScalarWhereInput | Prisma.RoomScalarWhereInput[];
};
export type RoomUncheckedUpdateManyWithoutPlayer2NestedInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutPlayer2Input, Prisma.RoomUncheckedCreateWithoutPlayer2Input> | Prisma.RoomCreateWithoutPlayer2Input[] | Prisma.RoomUncheckedCreateWithoutPlayer2Input[];
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutPlayer2Input | Prisma.RoomCreateOrConnectWithoutPlayer2Input[];
    upsert?: Prisma.RoomUpsertWithWhereUniqueWithoutPlayer2Input | Prisma.RoomUpsertWithWhereUniqueWithoutPlayer2Input[];
    createMany?: Prisma.RoomCreateManyPlayer2InputEnvelope;
    set?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    disconnect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    delete?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    connect?: Prisma.RoomWhereUniqueInput | Prisma.RoomWhereUniqueInput[];
    update?: Prisma.RoomUpdateWithWhereUniqueWithoutPlayer2Input | Prisma.RoomUpdateWithWhereUniqueWithoutPlayer2Input[];
    updateMany?: Prisma.RoomUpdateManyWithWhereWithoutPlayer2Input | Prisma.RoomUpdateManyWithWhereWithoutPlayer2Input[];
    deleteMany?: Prisma.RoomScalarWhereInput | Prisma.RoomScalarWhereInput[];
};
export type EnumRoomStatusFieldUpdateOperationsInput = {
    set?: $Enums.RoomStatus;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type RoomCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutMessagesInput, Prisma.RoomUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.RoomWhereUniqueInput;
};
export type RoomUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutMessagesInput, Prisma.RoomUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.RoomUpsertWithoutMessagesInput;
    connect?: Prisma.RoomWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RoomUpdateToOneWithWhereWithoutMessagesInput, Prisma.RoomUpdateWithoutMessagesInput>, Prisma.RoomUncheckedUpdateWithoutMessagesInput>;
};
export type RoomCreateNestedOneWithoutVotesInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutVotesInput, Prisma.RoomUncheckedCreateWithoutVotesInput>;
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutVotesInput;
    connect?: Prisma.RoomWhereUniqueInput;
};
export type RoomUpdateOneRequiredWithoutVotesNestedInput = {
    create?: Prisma.XOR<Prisma.RoomCreateWithoutVotesInput, Prisma.RoomUncheckedCreateWithoutVotesInput>;
    connectOrCreate?: Prisma.RoomCreateOrConnectWithoutVotesInput;
    upsert?: Prisma.RoomUpsertWithoutVotesInput;
    connect?: Prisma.RoomWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RoomUpdateToOneWithWhereWithoutVotesInput, Prisma.RoomUpdateWithoutVotesInput>, Prisma.RoomUncheckedUpdateWithoutVotesInput>;
};
export type RoomCreateWithoutPlayer1Input = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player2?: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer2Input;
    messages?: Prisma.MessageCreateNestedManyWithoutRoomInput;
    votes?: Prisma.VoteCreateNestedManyWithoutRoomInput;
};
export type RoomUncheckedCreateWithoutPlayer1Input = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player2Id?: string | null;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutRoomInput;
    votes?: Prisma.VoteUncheckedCreateNestedManyWithoutRoomInput;
};
export type RoomCreateOrConnectWithoutPlayer1Input = {
    where: Prisma.RoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomCreateWithoutPlayer1Input, Prisma.RoomUncheckedCreateWithoutPlayer1Input>;
};
export type RoomCreateManyPlayer1InputEnvelope = {
    data: Prisma.RoomCreateManyPlayer1Input | Prisma.RoomCreateManyPlayer1Input[];
    skipDuplicates?: boolean;
};
export type RoomCreateWithoutPlayer2Input = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer1Input;
    messages?: Prisma.MessageCreateNestedManyWithoutRoomInput;
    votes?: Prisma.VoteCreateNestedManyWithoutRoomInput;
};
export type RoomUncheckedCreateWithoutPlayer2Input = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1Id: string;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutRoomInput;
    votes?: Prisma.VoteUncheckedCreateNestedManyWithoutRoomInput;
};
export type RoomCreateOrConnectWithoutPlayer2Input = {
    where: Prisma.RoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomCreateWithoutPlayer2Input, Prisma.RoomUncheckedCreateWithoutPlayer2Input>;
};
export type RoomCreateManyPlayer2InputEnvelope = {
    data: Prisma.RoomCreateManyPlayer2Input | Prisma.RoomCreateManyPlayer2Input[];
    skipDuplicates?: boolean;
};
export type RoomUpsertWithWhereUniqueWithoutPlayer1Input = {
    where: Prisma.RoomWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomUpdateWithoutPlayer1Input, Prisma.RoomUncheckedUpdateWithoutPlayer1Input>;
    create: Prisma.XOR<Prisma.RoomCreateWithoutPlayer1Input, Prisma.RoomUncheckedCreateWithoutPlayer1Input>;
};
export type RoomUpdateWithWhereUniqueWithoutPlayer1Input = {
    where: Prisma.RoomWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomUpdateWithoutPlayer1Input, Prisma.RoomUncheckedUpdateWithoutPlayer1Input>;
};
export type RoomUpdateManyWithWhereWithoutPlayer1Input = {
    where: Prisma.RoomScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomUpdateManyMutationInput, Prisma.RoomUncheckedUpdateManyWithoutPlayer1Input>;
};
export type RoomScalarWhereInput = {
    AND?: Prisma.RoomScalarWhereInput | Prisma.RoomScalarWhereInput[];
    OR?: Prisma.RoomScalarWhereInput[];
    NOT?: Prisma.RoomScalarWhereInput | Prisma.RoomScalarWhereInput[];
    id?: Prisma.StringFilter<"Room"> | string;
    status?: Prisma.EnumRoomStatusFilter<"Room"> | $Enums.RoomStatus;
    topicId?: Prisma.IntFilter<"Room"> | number;
    createdAt?: Prisma.DateTimeFilter<"Room"> | Date | string;
    player1Id?: Prisma.StringFilter<"Room"> | string;
    player2Id?: Prisma.StringNullableFilter<"Room"> | string | null;
};
export type RoomUpsertWithWhereUniqueWithoutPlayer2Input = {
    where: Prisma.RoomWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomUpdateWithoutPlayer2Input, Prisma.RoomUncheckedUpdateWithoutPlayer2Input>;
    create: Prisma.XOR<Prisma.RoomCreateWithoutPlayer2Input, Prisma.RoomUncheckedCreateWithoutPlayer2Input>;
};
export type RoomUpdateWithWhereUniqueWithoutPlayer2Input = {
    where: Prisma.RoomWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomUpdateWithoutPlayer2Input, Prisma.RoomUncheckedUpdateWithoutPlayer2Input>;
};
export type RoomUpdateManyWithWhereWithoutPlayer2Input = {
    where: Prisma.RoomScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomUpdateManyMutationInput, Prisma.RoomUncheckedUpdateManyWithoutPlayer2Input>;
};
export type RoomCreateWithoutMessagesInput = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer1Input;
    player2?: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer2Input;
    votes?: Prisma.VoteCreateNestedManyWithoutRoomInput;
};
export type RoomUncheckedCreateWithoutMessagesInput = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1Id: string;
    player2Id?: string | null;
    votes?: Prisma.VoteUncheckedCreateNestedManyWithoutRoomInput;
};
export type RoomCreateOrConnectWithoutMessagesInput = {
    where: Prisma.RoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomCreateWithoutMessagesInput, Prisma.RoomUncheckedCreateWithoutMessagesInput>;
};
export type RoomUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.RoomUpdateWithoutMessagesInput, Prisma.RoomUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.RoomCreateWithoutMessagesInput, Prisma.RoomUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.RoomWhereInput;
};
export type RoomUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.RoomWhereInput;
    data: Prisma.XOR<Prisma.RoomUpdateWithoutMessagesInput, Prisma.RoomUncheckedUpdateWithoutMessagesInput>;
};
export type RoomUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1?: Prisma.UserUpdateOneRequiredWithoutRoomsAsPlayer1NestedInput;
    player2?: Prisma.UserUpdateOneWithoutRoomsAsPlayer2NestedInput;
    votes?: Prisma.VoteUpdateManyWithoutRoomNestedInput;
};
export type RoomUncheckedUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1Id?: Prisma.StringFieldUpdateOperationsInput | string;
    player2Id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    votes?: Prisma.VoteUncheckedUpdateManyWithoutRoomNestedInput;
};
export type RoomCreateWithoutVotesInput = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer1Input;
    player2?: Prisma.UserCreateNestedOneWithoutRoomsAsPlayer2Input;
    messages?: Prisma.MessageCreateNestedManyWithoutRoomInput;
};
export type RoomUncheckedCreateWithoutVotesInput = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1Id: string;
    player2Id?: string | null;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutRoomInput;
};
export type RoomCreateOrConnectWithoutVotesInput = {
    where: Prisma.RoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomCreateWithoutVotesInput, Prisma.RoomUncheckedCreateWithoutVotesInput>;
};
export type RoomUpsertWithoutVotesInput = {
    update: Prisma.XOR<Prisma.RoomUpdateWithoutVotesInput, Prisma.RoomUncheckedUpdateWithoutVotesInput>;
    create: Prisma.XOR<Prisma.RoomCreateWithoutVotesInput, Prisma.RoomUncheckedCreateWithoutVotesInput>;
    where?: Prisma.RoomWhereInput;
};
export type RoomUpdateToOneWithWhereWithoutVotesInput = {
    where?: Prisma.RoomWhereInput;
    data: Prisma.XOR<Prisma.RoomUpdateWithoutVotesInput, Prisma.RoomUncheckedUpdateWithoutVotesInput>;
};
export type RoomUpdateWithoutVotesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1?: Prisma.UserUpdateOneRequiredWithoutRoomsAsPlayer1NestedInput;
    player2?: Prisma.UserUpdateOneWithoutRoomsAsPlayer2NestedInput;
    messages?: Prisma.MessageUpdateManyWithoutRoomNestedInput;
};
export type RoomUncheckedUpdateWithoutVotesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1Id?: Prisma.StringFieldUpdateOperationsInput | string;
    player2Id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutRoomNestedInput;
};
export type RoomCreateManyPlayer1Input = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player2Id?: string | null;
};
export type RoomCreateManyPlayer2Input = {
    id?: string;
    status?: $Enums.RoomStatus;
    topicId: number;
    createdAt?: Date | string;
    player1Id: string;
};
export type RoomUpdateWithoutPlayer1Input = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player2?: Prisma.UserUpdateOneWithoutRoomsAsPlayer2NestedInput;
    messages?: Prisma.MessageUpdateManyWithoutRoomNestedInput;
    votes?: Prisma.VoteUpdateManyWithoutRoomNestedInput;
};
export type RoomUncheckedUpdateWithoutPlayer1Input = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player2Id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutRoomNestedInput;
    votes?: Prisma.VoteUncheckedUpdateManyWithoutRoomNestedInput;
};
export type RoomUncheckedUpdateManyWithoutPlayer1Input = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player2Id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RoomUpdateWithoutPlayer2Input = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1?: Prisma.UserUpdateOneRequiredWithoutRoomsAsPlayer1NestedInput;
    messages?: Prisma.MessageUpdateManyWithoutRoomNestedInput;
    votes?: Prisma.VoteUpdateManyWithoutRoomNestedInput;
};
export type RoomUncheckedUpdateWithoutPlayer2Input = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1Id?: Prisma.StringFieldUpdateOperationsInput | string;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutRoomNestedInput;
    votes?: Prisma.VoteUncheckedUpdateManyWithoutRoomNestedInput;
};
export type RoomUncheckedUpdateManyWithoutPlayer2Input = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRoomStatusFieldUpdateOperationsInput | $Enums.RoomStatus;
    topicId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    player1Id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomCountOutputType = {
    messages: number;
    votes: number;
};
export type RoomCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    messages?: boolean | RoomCountOutputTypeCountMessagesArgs;
    votes?: boolean | RoomCountOutputTypeCountVotesArgs;
};
export type RoomCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomCountOutputTypeSelect<ExtArgs> | null;
};
export type RoomCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MessageWhereInput;
};
export type RoomCountOutputTypeCountVotesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VoteWhereInput;
};
export type RoomSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    topicId?: boolean;
    createdAt?: boolean;
    player1Id?: boolean;
    player2Id?: boolean;
    player1?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    player2?: boolean | Prisma.Room$player2Args<ExtArgs>;
    messages?: boolean | Prisma.Room$messagesArgs<ExtArgs>;
    votes?: boolean | Prisma.Room$votesArgs<ExtArgs>;
    _count?: boolean | Prisma.RoomCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["room"]>;
export type RoomSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    topicId?: boolean;
    createdAt?: boolean;
    player1Id?: boolean;
    player2Id?: boolean;
    player1?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    player2?: boolean | Prisma.Room$player2Args<ExtArgs>;
}, ExtArgs["result"]["room"]>;
export type RoomSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    topicId?: boolean;
    createdAt?: boolean;
    player1Id?: boolean;
    player2Id?: boolean;
    player1?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    player2?: boolean | Prisma.Room$player2Args<ExtArgs>;
}, ExtArgs["result"]["room"]>;
export type RoomSelectScalar = {
    id?: boolean;
    status?: boolean;
    topicId?: boolean;
    createdAt?: boolean;
    player1Id?: boolean;
    player2Id?: boolean;
};
export type RoomOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "status" | "topicId" | "createdAt" | "player1Id" | "player2Id", ExtArgs["result"]["room"]>;
export type RoomInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    player1?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    player2?: boolean | Prisma.Room$player2Args<ExtArgs>;
    messages?: boolean | Prisma.Room$messagesArgs<ExtArgs>;
    votes?: boolean | Prisma.Room$votesArgs<ExtArgs>;
    _count?: boolean | Prisma.RoomCountOutputTypeDefaultArgs<ExtArgs>;
};
export type RoomIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    player1?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    player2?: boolean | Prisma.Room$player2Args<ExtArgs>;
};
export type RoomIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    player1?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    player2?: boolean | Prisma.Room$player2Args<ExtArgs>;
};
export type $RoomPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Room";
    objects: {
        player1: Prisma.$UserPayload<ExtArgs>;
        player2: Prisma.$UserPayload<ExtArgs> | null;
        messages: Prisma.$MessagePayload<ExtArgs>[];
        votes: Prisma.$VotePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        status: $Enums.RoomStatus;
        topicId: number;
        createdAt: Date;
        player1Id: string;
        player2Id: string | null;
    }, ExtArgs["result"]["room"]>;
    composites: {};
};
export type RoomGetPayload<S extends boolean | null | undefined | RoomDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RoomPayload, S>;
export type RoomCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RoomCountAggregateInputType | true;
};
export interface RoomDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Room'];
        meta: {
            name: 'Room';
        };
    };
    findUnique<T extends RoomFindUniqueArgs>(args: Prisma.SelectSubset<T, RoomFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RoomFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RoomFindFirstArgs>(args?: Prisma.SelectSubset<T, RoomFindFirstArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RoomFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RoomFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RoomFindManyArgs>(args?: Prisma.SelectSubset<T, RoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RoomCreateArgs>(args: Prisma.SelectSubset<T, RoomCreateArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RoomCreateManyArgs>(args?: Prisma.SelectSubset<T, RoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RoomCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RoomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RoomDeleteArgs>(args: Prisma.SelectSubset<T, RoomDeleteArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RoomUpdateArgs>(args: Prisma.SelectSubset<T, RoomUpdateArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RoomDeleteManyArgs>(args?: Prisma.SelectSubset<T, RoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RoomUpdateManyArgs>(args: Prisma.SelectSubset<T, RoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RoomUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RoomUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RoomUpsertArgs>(args: Prisma.SelectSubset<T, RoomUpsertArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RoomCountArgs>(args?: Prisma.Subset<T, RoomCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RoomCountAggregateOutputType> : number>;
    aggregate<T extends RoomAggregateArgs>(args: Prisma.Subset<T, RoomAggregateArgs>): Prisma.PrismaPromise<GetRoomAggregateType<T>>;
    groupBy<T extends RoomGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RoomGroupByArgs['orderBy'];
    } : {
        orderBy?: RoomGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RoomFieldRefs;
}
export interface Prisma__RoomClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    player1<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    player2<T extends Prisma.Room$player2Args<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Room$player2Args<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    messages<T extends Prisma.Room$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Room$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    votes<T extends Prisma.Room$votesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Room$votesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RoomFieldRefs {
    readonly id: Prisma.FieldRef<"Room", 'String'>;
    readonly status: Prisma.FieldRef<"Room", 'RoomStatus'>;
    readonly topicId: Prisma.FieldRef<"Room", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Room", 'DateTime'>;
    readonly player1Id: Prisma.FieldRef<"Room", 'String'>;
    readonly player2Id: Prisma.FieldRef<"Room", 'String'>;
}
export type RoomFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where: Prisma.RoomWhereUniqueInput;
};
export type RoomFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where: Prisma.RoomWhereUniqueInput;
};
export type RoomFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where?: Prisma.RoomWhereInput;
    orderBy?: Prisma.RoomOrderByWithRelationInput | Prisma.RoomOrderByWithRelationInput[];
    cursor?: Prisma.RoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomScalarFieldEnum | Prisma.RoomScalarFieldEnum[];
};
export type RoomFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where?: Prisma.RoomWhereInput;
    orderBy?: Prisma.RoomOrderByWithRelationInput | Prisma.RoomOrderByWithRelationInput[];
    cursor?: Prisma.RoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomScalarFieldEnum | Prisma.RoomScalarFieldEnum[];
};
export type RoomFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where?: Prisma.RoomWhereInput;
    orderBy?: Prisma.RoomOrderByWithRelationInput | Prisma.RoomOrderByWithRelationInput[];
    cursor?: Prisma.RoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomScalarFieldEnum | Prisma.RoomScalarFieldEnum[];
};
export type RoomCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomCreateInput, Prisma.RoomUncheckedCreateInput>;
};
export type RoomCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RoomCreateManyInput | Prisma.RoomCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RoomCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    data: Prisma.RoomCreateManyInput | Prisma.RoomCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.RoomIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type RoomUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomUpdateInput, Prisma.RoomUncheckedUpdateInput>;
    where: Prisma.RoomWhereUniqueInput;
};
export type RoomUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RoomUpdateManyMutationInput, Prisma.RoomUncheckedUpdateManyInput>;
    where?: Prisma.RoomWhereInput;
    limit?: number;
};
export type RoomUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomUpdateManyMutationInput, Prisma.RoomUncheckedUpdateManyInput>;
    where?: Prisma.RoomWhereInput;
    limit?: number;
    include?: Prisma.RoomIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type RoomUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where: Prisma.RoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomCreateInput, Prisma.RoomUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RoomUpdateInput, Prisma.RoomUncheckedUpdateInput>;
};
export type RoomDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where: Prisma.RoomWhereUniqueInput;
};
export type RoomDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomWhereInput;
    limit?: number;
};
export type Room$player2Args<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type Room$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MessageSelect<ExtArgs> | null;
    omit?: Prisma.MessageOmit<ExtArgs> | null;
    include?: Prisma.MessageInclude<ExtArgs> | null;
    where?: Prisma.MessageWhereInput;
    orderBy?: Prisma.MessageOrderByWithRelationInput | Prisma.MessageOrderByWithRelationInput[];
    cursor?: Prisma.MessageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MessageScalarFieldEnum | Prisma.MessageScalarFieldEnum[];
};
export type Room$votesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
    where?: Prisma.VoteWhereInput;
    orderBy?: Prisma.VoteOrderByWithRelationInput | Prisma.VoteOrderByWithRelationInput[];
    cursor?: Prisma.VoteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VoteScalarFieldEnum | Prisma.VoteScalarFieldEnum[];
};
export type RoomDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
};
