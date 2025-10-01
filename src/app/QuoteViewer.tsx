'use client'
import React, { useEffect, useState } from 'react'
import { getData } from './api/quote'


function QuoteViewer() {
    const [Quote, setQuote] = useState<any>(null)
    const [click, setClicked] = useState<boolean>(false)
    const [error, setError] = useState<boolean>(false)
    useEffect(()=>{
        const fetchQuote = async () => {
            try{
            const quote = await getData()
            setQuote(quote)
            setError(false)
            }catch(error){
                console.error("Error fetching quote:", error)
                setError(true)
            }
        }
        fetchQuote()
        console.log("Quote:", error)
    },[click])

    
  return (
    <div className='flex flex-col items-center gap-5 min-h-screen '>
        {Quote && (
            <div className='relative bg-gray-800 transition duration-500 ease-in-out transform
             hover:-translate-y-1 hover:scale-110 bg-opacity-10 p-20 min-w-200 min-h-70
             rounded-lg shadow-lg flex flex-col items-center justify-center'>
                <h1 className='text-2xl font-serif mb-5'>Daily Quote</h1>
                
                <h1 className='text-3xl font-serif'>"{Quote.content}"</h1>
                <h1 className='absolute bottom-7 right-7 text-lg font-serif'>{Quote.author}</h1>
            </div>
        )}
        
        {error ? <p className="text-red-300 text-xl">Error fetching quote...</p> : null}
        <button onClick={()=>setClicked(!click)}
        className='bg-gray-700 p-2 rounded-md transition duration-500 hover:scale-110'>
            New Quote
        </button>
    </div>
  )
}

export default QuoteViewer
