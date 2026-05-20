export type Category = 'HOUSE' | 'APARTMENT' | 'HOTEL' | 'FLAT' | 'ROOM' | 'MOTEL';
export type Condition = 'GOOD' | 'BAD';

export interface Country {
    id: number;
    name: string;
    continent: string;
}

export interface Host {
    id: number;
    name: string;
    surname: string;
    country_id: number;
}

export interface Accommodation {
    id: number;
    name: string;
    category: Category;
    host_id: number;
    condition: Condition;
    numRooms: number;
    rented: boolean;
}

export interface AuthResponse {
    token: string;
    username: string;
    role: string;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    password: string;
}