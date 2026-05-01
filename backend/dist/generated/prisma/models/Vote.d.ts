import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type VoteModel = runtime.Types.Result.DefaultSelection<Prisma.$VotePayload>;
export type AggregateVote = {
    _count: VoteCountAggregateOutputType | null;
    _min: VoteMinAggregateOutputType | null;
    _max: VoteMaxAggregateOutputType | null;
};
export type VoteMinAggregateOutputType = {
    id: string | null;
    winnerId: string | null;
    roomId: string | null;
    voterId: string | null;
};
export type VoteMaxAggregateOutputType = {
    id: string | null;
    winnerId: string | null;
    roomId: string | null;
    voterId: string | null;
};
export type VoteCountAggregateOutputType = {
    id: number;
    winnerId: number;
    roomId: number;
    voterId: number;
    _all: number;
};
export type VoteMinAggregateInputType = {
    id?: true;
    winnerId?: true;
    roomId?: true;
    voterId?: true;
};
export type VoteMaxAggregateInputType = {
    id?: true;
    winnerId?: true;
    roomId?: true;
    voterId?: true;
};
export type VoteCountAggregateInputType = {
    id?: true;
    winnerId?: true;
    roomId?: true;
    voterId?: true;
    _all?: true;
};
export type VoteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VoteWhereInput;
    orderBy?: Prisma.VoteOrderByWithRelationInput | Prisma.VoteOrderByWithRelationInput[];
    cursor?: Prisma.VoteWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | VoteCountAggregateInputType;
    _min?: VoteMinAggregateInputType;
    _max?: VoteMaxAggregateInputType;
};
export type GetVoteAggregateType<T extends VoteAggregateArgs> = {
    [P in keyof T & keyof AggregateVote]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVote[P]> : Prisma.GetScalarType<T[P], AggregateVote[P]>;
};
export type VoteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VoteWhereInput;
    orderBy?: Prisma.VoteOrderByWithAggregationInput | Prisma.VoteOrderByWithAggregationInput[];
    by: Prisma.VoteScalarFieldEnum[] | Prisma.VoteScalarFieldEnum;
    having?: Prisma.VoteScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VoteCountAggregateInputType | true;
    _min?: VoteMinAggregateInputType;
    _max?: VoteMaxAggregateInputType;
};
export type VoteGroupByOutputType = {
    id: string;
    winnerId: string;
    roomId: string;
    voterId: string;
    _count: VoteCountAggregateOutputType | null;
    _min: VoteMinAggregateOutputType | null;
    _max: VoteMaxAggregateOutputType | null;
};
export type GetVoteGroupByPayload<T extends VoteGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VoteGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VoteGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VoteGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VoteGroupByOutputType[P]>;
}>>;
export type VoteWhereInput = {
    AND?: Prisma.VoteWhereInput | Prisma.VoteWhereInput[];
    OR?: Prisma.VoteWhereInput[];
    NOT?: Prisma.VoteWhereInput | Prisma.VoteWhereInput[];
    id?: Prisma.StringFilter<"Vote"> | string;
    winnerId?: Prisma.StringFilter<"Vote"> | string;
    roomId?: Prisma.StringFilter<"Vote"> | string;
    voterId?: Prisma.StringFilter<"Vote"> | string;
    room?: Prisma.XOR<Prisma.RoomScalarRelationFilter, Prisma.RoomWhereInput>;
    voter?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type VoteOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    winnerId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    voterId?: Prisma.SortOrder;
    room?: Prisma.RoomOrderByWithRelationInput;
    voter?: Prisma.UserOrderByWithRelationInput;
};
export type VoteWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    roomId_voterId?: Prisma.VoteRoomIdVoterIdCompoundUniqueInput;
    AND?: Prisma.VoteWhereInput | Prisma.VoteWhereInput[];
    OR?: Prisma.VoteWhereInput[];
    NOT?: Prisma.VoteWhereInput | Prisma.VoteWhereInput[];
    winnerId?: Prisma.StringFilter<"Vote"> | string;
    roomId?: Prisma.StringFilter<"Vote"> | string;
    voterId?: Prisma.StringFilter<"Vote"> | string;
    room?: Prisma.XOR<Prisma.RoomScalarRelationFilter, Prisma.RoomWhereInput>;
    voter?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "roomId_voterId">;
export type VoteOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    winnerId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    voterId?: Prisma.SortOrder;
    _count?: Prisma.VoteCountOrderByAggregateInput;
    _max?: Prisma.VoteMaxOrderByAggregateInput;
    _min?: Prisma.VoteMinOrderByAggregateInput;
};
export type VoteScalarWhereWithAggregatesInput = {
    AND?: Prisma.VoteScalarWhereWithAggregatesInput | Prisma.VoteScalarWhereWithAggregatesInput[];
    OR?: Prisma.VoteScalarWhereWithAggregatesInput[];
    NOT?: Prisma.VoteScalarWhereWithAggregatesInput | Prisma.VoteScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Vote"> | string;
    winnerId?: Prisma.StringWithAggregatesFilter<"Vote"> | string;
    roomId?: Prisma.StringWithAggregatesFilter<"Vote"> | string;
    voterId?: Prisma.StringWithAggregatesFilter<"Vote"> | string;
};
export type VoteCreateInput = {
    id?: string;
    winnerId: string;
    room: Prisma.RoomCreateNestedOneWithoutVotesInput;
    voter: Prisma.UserCreateNestedOneWithoutVotesInput;
};
export type VoteUncheckedCreateInput = {
    id?: string;
    winnerId: string;
    roomId: string;
    voterId: string;
};
export type VoteUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    room?: Prisma.RoomUpdateOneRequiredWithoutVotesNestedInput;
    voter?: Prisma.UserUpdateOneRequiredWithoutVotesNestedInput;
};
export type VoteUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    voterId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type VoteCreateManyInput = {
    id?: string;
    winnerId: string;
    roomId: string;
    voterId: string;
};
export type VoteUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type VoteUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    voterId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type VoteListRelationFilter = {
    every?: Prisma.VoteWhereInput;
    some?: Prisma.VoteWhereInput;
    none?: Prisma.VoteWhereInput;
};
export type VoteOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type VoteRoomIdVoterIdCompoundUniqueInput = {
    roomId: string;
    voterId: string;
};
export type VoteCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    winnerId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    voterId?: Prisma.SortOrder;
};
export type VoteMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    winnerId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    voterId?: Prisma.SortOrder;
};
export type VoteMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    winnerId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    voterId?: Prisma.SortOrder;
};
export type VoteCreateNestedManyWithoutVoterInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutVoterInput, Prisma.VoteUncheckedCreateWithoutVoterInput> | Prisma.VoteCreateWithoutVoterInput[] | Prisma.VoteUncheckedCreateWithoutVoterInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutVoterInput | Prisma.VoteCreateOrConnectWithoutVoterInput[];
    createMany?: Prisma.VoteCreateManyVoterInputEnvelope;
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
};
export type VoteUncheckedCreateNestedManyWithoutVoterInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutVoterInput, Prisma.VoteUncheckedCreateWithoutVoterInput> | Prisma.VoteCreateWithoutVoterInput[] | Prisma.VoteUncheckedCreateWithoutVoterInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutVoterInput | Prisma.VoteCreateOrConnectWithoutVoterInput[];
    createMany?: Prisma.VoteCreateManyVoterInputEnvelope;
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
};
export type VoteUpdateManyWithoutVoterNestedInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutVoterInput, Prisma.VoteUncheckedCreateWithoutVoterInput> | Prisma.VoteCreateWithoutVoterInput[] | Prisma.VoteUncheckedCreateWithoutVoterInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutVoterInput | Prisma.VoteCreateOrConnectWithoutVoterInput[];
    upsert?: Prisma.VoteUpsertWithWhereUniqueWithoutVoterInput | Prisma.VoteUpsertWithWhereUniqueWithoutVoterInput[];
    createMany?: Prisma.VoteCreateManyVoterInputEnvelope;
    set?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    disconnect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    delete?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    update?: Prisma.VoteUpdateWithWhereUniqueWithoutVoterInput | Prisma.VoteUpdateWithWhereUniqueWithoutVoterInput[];
    updateMany?: Prisma.VoteUpdateManyWithWhereWithoutVoterInput | Prisma.VoteUpdateManyWithWhereWithoutVoterInput[];
    deleteMany?: Prisma.VoteScalarWhereInput | Prisma.VoteScalarWhereInput[];
};
export type VoteUncheckedUpdateManyWithoutVoterNestedInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutVoterInput, Prisma.VoteUncheckedCreateWithoutVoterInput> | Prisma.VoteCreateWithoutVoterInput[] | Prisma.VoteUncheckedCreateWithoutVoterInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutVoterInput | Prisma.VoteCreateOrConnectWithoutVoterInput[];
    upsert?: Prisma.VoteUpsertWithWhereUniqueWithoutVoterInput | Prisma.VoteUpsertWithWhereUniqueWithoutVoterInput[];
    createMany?: Prisma.VoteCreateManyVoterInputEnvelope;
    set?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    disconnect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    delete?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    update?: Prisma.VoteUpdateWithWhereUniqueWithoutVoterInput | Prisma.VoteUpdateWithWhereUniqueWithoutVoterInput[];
    updateMany?: Prisma.VoteUpdateManyWithWhereWithoutVoterInput | Prisma.VoteUpdateManyWithWhereWithoutVoterInput[];
    deleteMany?: Prisma.VoteScalarWhereInput | Prisma.VoteScalarWhereInput[];
};
export type VoteCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutRoomInput, Prisma.VoteUncheckedCreateWithoutRoomInput> | Prisma.VoteCreateWithoutRoomInput[] | Prisma.VoteUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutRoomInput | Prisma.VoteCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.VoteCreateManyRoomInputEnvelope;
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
};
export type VoteUncheckedCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutRoomInput, Prisma.VoteUncheckedCreateWithoutRoomInput> | Prisma.VoteCreateWithoutRoomInput[] | Prisma.VoteUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutRoomInput | Prisma.VoteCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.VoteCreateManyRoomInputEnvelope;
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
};
export type VoteUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutRoomInput, Prisma.VoteUncheckedCreateWithoutRoomInput> | Prisma.VoteCreateWithoutRoomInput[] | Prisma.VoteUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutRoomInput | Prisma.VoteCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.VoteUpsertWithWhereUniqueWithoutRoomInput | Prisma.VoteUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.VoteCreateManyRoomInputEnvelope;
    set?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    disconnect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    delete?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    update?: Prisma.VoteUpdateWithWhereUniqueWithoutRoomInput | Prisma.VoteUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.VoteUpdateManyWithWhereWithoutRoomInput | Prisma.VoteUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.VoteScalarWhereInput | Prisma.VoteScalarWhereInput[];
};
export type VoteUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.VoteCreateWithoutRoomInput, Prisma.VoteUncheckedCreateWithoutRoomInput> | Prisma.VoteCreateWithoutRoomInput[] | Prisma.VoteUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.VoteCreateOrConnectWithoutRoomInput | Prisma.VoteCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.VoteUpsertWithWhereUniqueWithoutRoomInput | Prisma.VoteUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.VoteCreateManyRoomInputEnvelope;
    set?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    disconnect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    delete?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    connect?: Prisma.VoteWhereUniqueInput | Prisma.VoteWhereUniqueInput[];
    update?: Prisma.VoteUpdateWithWhereUniqueWithoutRoomInput | Prisma.VoteUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.VoteUpdateManyWithWhereWithoutRoomInput | Prisma.VoteUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.VoteScalarWhereInput | Prisma.VoteScalarWhereInput[];
};
export type VoteCreateWithoutVoterInput = {
    id?: string;
    winnerId: string;
    room: Prisma.RoomCreateNestedOneWithoutVotesInput;
};
export type VoteUncheckedCreateWithoutVoterInput = {
    id?: string;
    winnerId: string;
    roomId: string;
};
export type VoteCreateOrConnectWithoutVoterInput = {
    where: Prisma.VoteWhereUniqueInput;
    create: Prisma.XOR<Prisma.VoteCreateWithoutVoterInput, Prisma.VoteUncheckedCreateWithoutVoterInput>;
};
export type VoteCreateManyVoterInputEnvelope = {
    data: Prisma.VoteCreateManyVoterInput | Prisma.VoteCreateManyVoterInput[];
    skipDuplicates?: boolean;
};
export type VoteUpsertWithWhereUniqueWithoutVoterInput = {
    where: Prisma.VoteWhereUniqueInput;
    update: Prisma.XOR<Prisma.VoteUpdateWithoutVoterInput, Prisma.VoteUncheckedUpdateWithoutVoterInput>;
    create: Prisma.XOR<Prisma.VoteCreateWithoutVoterInput, Prisma.VoteUncheckedCreateWithoutVoterInput>;
};
export type VoteUpdateWithWhereUniqueWithoutVoterInput = {
    where: Prisma.VoteWhereUniqueInput;
    data: Prisma.XOR<Prisma.VoteUpdateWithoutVoterInput, Prisma.VoteUncheckedUpdateWithoutVoterInput>;
};
export type VoteUpdateManyWithWhereWithoutVoterInput = {
    where: Prisma.VoteScalarWhereInput;
    data: Prisma.XOR<Prisma.VoteUpdateManyMutationInput, Prisma.VoteUncheckedUpdateManyWithoutVoterInput>;
};
export type VoteScalarWhereInput = {
    AND?: Prisma.VoteScalarWhereInput | Prisma.VoteScalarWhereInput[];
    OR?: Prisma.VoteScalarWhereInput[];
    NOT?: Prisma.VoteScalarWhereInput | Prisma.VoteScalarWhereInput[];
    id?: Prisma.StringFilter<"Vote"> | string;
    winnerId?: Prisma.StringFilter<"Vote"> | string;
    roomId?: Prisma.StringFilter<"Vote"> | string;
    voterId?: Prisma.StringFilter<"Vote"> | string;
};
export type VoteCreateWithoutRoomInput = {
    id?: string;
    winnerId: string;
    voter: Prisma.UserCreateNestedOneWithoutVotesInput;
};
export type VoteUncheckedCreateWithoutRoomInput = {
    id?: string;
    winnerId: string;
    voterId: string;
};
export type VoteCreateOrConnectWithoutRoomInput = {
    where: Prisma.VoteWhereUniqueInput;
    create: Prisma.XOR<Prisma.VoteCreateWithoutRoomInput, Prisma.VoteUncheckedCreateWithoutRoomInput>;
};
export type VoteCreateManyRoomInputEnvelope = {
    data: Prisma.VoteCreateManyRoomInput | Prisma.VoteCreateManyRoomInput[];
    skipDuplicates?: boolean;
};
export type VoteUpsertWithWhereUniqueWithoutRoomInput = {
    where: Prisma.VoteWhereUniqueInput;
    update: Prisma.XOR<Prisma.VoteUpdateWithoutRoomInput, Prisma.VoteUncheckedUpdateWithoutRoomInput>;
    create: Prisma.XOR<Prisma.VoteCreateWithoutRoomInput, Prisma.VoteUncheckedCreateWithoutRoomInput>;
};
export type VoteUpdateWithWhereUniqueWithoutRoomInput = {
    where: Prisma.VoteWhereUniqueInput;
    data: Prisma.XOR<Prisma.VoteUpdateWithoutRoomInput, Prisma.VoteUncheckedUpdateWithoutRoomInput>;
};
export type VoteUpdateManyWithWhereWithoutRoomInput = {
    where: Prisma.VoteScalarWhereInput;
    data: Prisma.XOR<Prisma.VoteUpdateManyMutationInput, Prisma.VoteUncheckedUpdateManyWithoutRoomInput>;
};
export type VoteCreateManyVoterInput = {
    id?: string;
    winnerId: string;
    roomId: string;
};
export type VoteUpdateWithoutVoterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    room?: Prisma.RoomUpdateOneRequiredWithoutVotesNestedInput;
};
export type VoteUncheckedUpdateWithoutVoterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type VoteUncheckedUpdateManyWithoutVoterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type VoteCreateManyRoomInput = {
    id?: string;
    winnerId: string;
    voterId: string;
};
export type VoteUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    voter?: Prisma.UserUpdateOneRequiredWithoutVotesNestedInput;
};
export type VoteUncheckedUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    voterId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type VoteUncheckedUpdateManyWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    winnerId?: Prisma.StringFieldUpdateOperationsInput | string;
    voterId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type VoteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    winnerId?: boolean;
    roomId?: boolean;
    voterId?: boolean;
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    voter?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vote"]>;
export type VoteSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    winnerId?: boolean;
    roomId?: boolean;
    voterId?: boolean;
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    voter?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vote"]>;
export type VoteSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    winnerId?: boolean;
    roomId?: boolean;
    voterId?: boolean;
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    voter?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vote"]>;
export type VoteSelectScalar = {
    id?: boolean;
    winnerId?: boolean;
    roomId?: boolean;
    voterId?: boolean;
};
export type VoteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "winnerId" | "roomId" | "voterId", ExtArgs["result"]["vote"]>;
export type VoteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    voter?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type VoteIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    voter?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type VoteIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    voter?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $VotePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Vote";
    objects: {
        room: Prisma.$RoomPayload<ExtArgs>;
        voter: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        winnerId: string;
        roomId: string;
        voterId: string;
    }, ExtArgs["result"]["vote"]>;
    composites: {};
};
export type VoteGetPayload<S extends boolean | null | undefined | VoteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VotePayload, S>;
export type VoteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<VoteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VoteCountAggregateInputType | true;
};
export interface VoteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Vote'];
        meta: {
            name: 'Vote';
        };
    };
    findUnique<T extends VoteFindUniqueArgs>(args: Prisma.SelectSubset<T, VoteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends VoteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VoteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends VoteFindFirstArgs>(args?: Prisma.SelectSubset<T, VoteFindFirstArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends VoteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VoteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends VoteFindManyArgs>(args?: Prisma.SelectSubset<T, VoteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends VoteCreateArgs>(args: Prisma.SelectSubset<T, VoteCreateArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends VoteCreateManyArgs>(args?: Prisma.SelectSubset<T, VoteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends VoteCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, VoteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends VoteDeleteArgs>(args: Prisma.SelectSubset<T, VoteDeleteArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends VoteUpdateArgs>(args: Prisma.SelectSubset<T, VoteUpdateArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends VoteDeleteManyArgs>(args?: Prisma.SelectSubset<T, VoteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends VoteUpdateManyArgs>(args: Prisma.SelectSubset<T, VoteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends VoteUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, VoteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends VoteUpsertArgs>(args: Prisma.SelectSubset<T, VoteUpsertArgs<ExtArgs>>): Prisma.Prisma__VoteClient<runtime.Types.Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends VoteCountArgs>(args?: Prisma.Subset<T, VoteCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VoteCountAggregateOutputType> : number>;
    aggregate<T extends VoteAggregateArgs>(args: Prisma.Subset<T, VoteAggregateArgs>): Prisma.PrismaPromise<GetVoteAggregateType<T>>;
    groupBy<T extends VoteGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: VoteGroupByArgs['orderBy'];
    } : {
        orderBy?: VoteGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, VoteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVoteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: VoteFieldRefs;
}
export interface Prisma__VoteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    room<T extends Prisma.RoomDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RoomDefaultArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    voter<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface VoteFieldRefs {
    readonly id: Prisma.FieldRef<"Vote", 'String'>;
    readonly winnerId: Prisma.FieldRef<"Vote", 'String'>;
    readonly roomId: Prisma.FieldRef<"Vote", 'String'>;
    readonly voterId: Prisma.FieldRef<"Vote", 'String'>;
}
export type VoteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
    where: Prisma.VoteWhereUniqueInput;
};
export type VoteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
    where: Prisma.VoteWhereUniqueInput;
};
export type VoteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type VoteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type VoteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type VoteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VoteCreateInput, Prisma.VoteUncheckedCreateInput>;
};
export type VoteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.VoteCreateManyInput | Prisma.VoteCreateManyInput[];
    skipDuplicates?: boolean;
};
export type VoteCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    data: Prisma.VoteCreateManyInput | Prisma.VoteCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.VoteIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type VoteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VoteUpdateInput, Prisma.VoteUncheckedUpdateInput>;
    where: Prisma.VoteWhereUniqueInput;
};
export type VoteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.VoteUpdateManyMutationInput, Prisma.VoteUncheckedUpdateManyInput>;
    where?: Prisma.VoteWhereInput;
    limit?: number;
};
export type VoteUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VoteUpdateManyMutationInput, Prisma.VoteUncheckedUpdateManyInput>;
    where?: Prisma.VoteWhereInput;
    limit?: number;
    include?: Prisma.VoteIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type VoteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
    where: Prisma.VoteWhereUniqueInput;
    create: Prisma.XOR<Prisma.VoteCreateInput, Prisma.VoteUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.VoteUpdateInput, Prisma.VoteUncheckedUpdateInput>;
};
export type VoteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
    where: Prisma.VoteWhereUniqueInput;
};
export type VoteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VoteWhereInput;
    limit?: number;
};
export type VoteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VoteSelect<ExtArgs> | null;
    omit?: Prisma.VoteOmit<ExtArgs> | null;
    include?: Prisma.VoteInclude<ExtArgs> | null;
};
