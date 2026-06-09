const API_URL = process.env.NEXT_PUBLIC_API_URL

async function getData() {
    const response = await fetch(
        `${API_URL}/api/products`, {
            cache: 'no-store',
            next: {
        revalidate: 0,
      },
        }
    )
    
    if(!response.ok) {
        throw new Error('Error')
    }

    return await response.json()
}

export default getData