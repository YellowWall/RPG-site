import { Newsitem } from "../lib/definitions";
import { Lusitana } from "next/font/google";
import { reasonableDate } from "../lib/utils";

const headerfont = Lusitana;
export default async function NewsCardStack({
    news,
}:{
    news: Newsitem[];
}){
    return (
        <div className="newsCardStack">
            <h1>Síðu Fréttir</h1>
            {news?.map((item)=>(
                <div
                key={item.news_id}
                className="newsCard">
                    <div className="newsheader">
                        <h1>{item.title}</h1>
                        <h3>{reasonableDate(item.created_date)}</h3>
                        <h2>{item.author}</h2>
                    </div>
                    <div className="newsBody">
                        {item.text}
                        {item.created_date.valueOf()!=item.edited_date.valueOf()&&(
                            <sub>This story was updated {reasonableDate(item.edited_date)}</sub>
                        )}
                        </div>
                </div>
            ))}
        </div>
    )
}