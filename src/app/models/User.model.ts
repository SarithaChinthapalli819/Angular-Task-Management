export class User {
    idToken: string;
    email: string
    refreshToken: string;
    expiresIn: Date;
    localId: string;
    registered?:boolean
}