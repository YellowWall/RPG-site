import { Book, Chapter, Infobox } from "../lib/definitions";
import { reasonableDate } from "../lib/utils";

export default async function bookDisplay({
    book,
    }:{book:Book;}){
        return (
            <div className="bookArea">
                <div className="chapterNav">
                    {book?.chapters.map((chapter)=>(
                        <div
                        key={chapter.place}>
                            {chapter.title}
                        </div>
                    ))}
                </div>
                <div className="bookText">
                    <h1>{book.title}</h1>
                    <h2>{book.author}</h2>
                    <h3>Síðasta uppfærsla texta: {reasonableDate(book.edited_date)}</h3>
                    {book?.chapters.map((chapter)=>(
                        <div key={chapter.place}>
                            <div className="chapterHeader">{chapter.title}</div>
                            <h3>síðasta uppfærsla kafla: {reasonableDate(chapter.edited_date)}</h3>
                            <div>{chapter.text}</div>
                            {chapter?.infoboxes.map((infobox)=>(
                                <div className="infobox" key={infobox.place}>{infobox.text}</div>
                            ))}
                            {chapter?.subchapters.map((subchapter)=>(
                                <div key={subchapter.place}></div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        )
}