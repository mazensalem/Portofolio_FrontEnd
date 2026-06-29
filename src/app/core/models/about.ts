import { ISocial } from "./socail";

export interface IAbout {
    title: string;
    summary:string;
    socials:ISocial[];
    phone:string;
    address:string;
    email:string;
}