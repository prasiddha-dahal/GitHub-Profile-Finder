import { useGithubProfile } from "../hooks/useGithubProfile";

const GithubProfileFinder = () => {
  const {
    userName,
    setUserName,
    profile,
    loading,
    error,
    fetchProfile,
    handleKeyDown,
  } = useGithubProfile();

  return (
    <div className="min-h-screen w-full flex bg-amber-100 justify-center items-center px-4">
      <div className="w-full max-w-md bg-amber-200 rounded-2xl p-6 flex flex-col gap-4">
        
        {/* Heading */}
        <h1 className="text-xl font-bold text-center">Github Profile Finder</h1>

        {/* Input and Search */}
        <div className="flex gap-2">
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 outline-none border border-black px-3 py-2 rounded-2xl"
            placeholder="Enter username"
          />
          <button
            className="border border-black rounded-2xl px-4 py-2 hover:bg-yellow-400 cursor-pointer"
            onClick={fetchProfile}
          >
            Search
          </button>
        </div>

        {/* States */}
        {loading && <p className="text-center text-gray-500">loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {/* Profile */}
        {profile && (
          <div className="flex flex-col items-center gap-3 border border-black rounded-2xl p-4 bg-amber-100">
            
            <img
              src={profile.avatar_url}
              alt={profile.login}
              className="w-20 h-20 rounded-full border border-black"
            />

            <div className="text-center">
              <p className="font-bold text-lg">{profile.login}</p>
              <p className="text-sm text-gray-500">@{profile.login}</p>
            </div>

            {profile.bio && (
              <p className="text-sm text-center text-gray-600">{profile.bio}</p>
            )}

            <div className="flex justify-around w-full border-t border-black pt-3">
              <div className="text-center">
                <p className="font-bold">{profile.followers}</p>
                <p className="text-xs text-gray-500">Followers</p>
              </div>
              <div className="text-center">
                <p className="font-bold">{profile.following}</p>
                <p className="text-xs text-gray-500">Following</p>
              </div>
              <div className="text-center">
                <p className="font-bold">{profile.public_repos}</p>
                <p className="text-xs text-gray-500">Repos</p>
              </div>
            </div>

            {profile.location && (
              <p className="text-sm text-gray-500">📍 {profile.location}</p>
            )}

            <a
              href={profile.html_url}
              target="_blank"
              rel="noreferrer"
              className="w-full text-center border border-black rounded-2xl py-2 text-sm hover:bg-yellow-400"
            >
              View on GitHub
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default GithubProfileFinder;