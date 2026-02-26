
import GptMovieSuggestion from './GptMovieSuggestion'
import GptSearchBar from './GptSearchBar'

const GptSearch = () => {
  return (
    <div className='overflow-x-hidden'>
        <GptSearchBar />
        <GptMovieSuggestion />
    </div>
  )
}

export default GptSearch