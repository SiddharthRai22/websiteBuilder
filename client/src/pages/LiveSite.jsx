import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { serverUrl } from '../config';
import axios from 'axios';

const LiveSite = () => {
  const { id } = useParams()
  const [html, setHtml] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const handleGetWebsite = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/website/get-by-slug/${id}`
        );
        setHtml(result.data.latestCode)
      } catch (error) {
        console.log(error);
        setError("Site not found")
      }
    };
    handleGetWebsite();
  }, [id]);

  if (error) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-[#f7f4ed] text-[#1c1c1c] px-6 text-center'>
        <h1 className='text-2xl font-semibold tracking-[-0.02em] mb-2'>{error}</h1>
        <p className='text-sm text-[#5f5f5d] mb-6'>
          The requested website link may have expired or does not exist.
        </p>
        <Link to="/" className='btn-dark text-sm font-normal'>
          Return to WebGen.ai
        </Link>
      </div>
    )
  }

  return (
    <iframe
      title='Live Site'
      srcDoc={html}
      className='w-screen h-screen border-none bg-white'
      sandbox='allow-scripts allow-same-origin allow-forms'
    />
  )
}

export default LiveSite
