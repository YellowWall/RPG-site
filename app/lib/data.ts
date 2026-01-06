import postgres from 'postgres';
import { Newsitem } from './definitions';

const sql = postgres(process.env.POSTGRES_URL!,{ssl:'require'})

export async function fetchNews(){
    try{
        const data = await sql<Newsitem[]>`SELECT * from newsitems`;
        return data;
    } catch(error){
        console.log('database Error:', error)
        throw new Error('Failed to fetch news items')
    }
}