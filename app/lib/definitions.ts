export type Newsitem = {
    news_id:number;
    title: string; 
    author: string; 
    created_date: Date; 
    edited_date:Date;
    text: string;
}
export type Book = {
    title: string;
    author: string;
    created_date: Date;
    edited_date: Date;
    chapters: Chapter[];
}
export type Chapter ={
    place: number;
    title: string;
    editor: string;
    edited_date: Date;
    text: string;
    subchapters: Chapter[];
    infoboxes: Infobox[];
}
export type Infobox={
    place: number;
    header: string;
    text:string;
    infograph: null;
}