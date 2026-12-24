import { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { getLike, toggleLike, type Like, type PostSummary } from "../../lib/api";
import { useAccount } from "../../lib/session";
import { useAction } from "../../lib/useAction";
import { useLoad } from "../../lib/useLoad";

// Only someone signed in has a like to ask for
const load = async (id: string, signal: AbortSignal) => (id ? getLike(id, signal) : undefined);

export const LikeButton = ({ post }: { post: PostSummary }) => {
  const account = useAccount();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { data: saved } = useLoad(account ? post.id : "", load);
  const [changed, setChanged] = useState<Like>();
  const { error, run } = useAction();
  const { liked, likesCount } = changed ?? saved ?? { liked: false, likesCount: post.likesCount };

  const press = () => {
    if (!account) return navigate("/signin", { state: { from: pathname } });
    run(async () => setChanged(await toggleLike(post.id)));
  };

  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={press}
        aria-pressed={liked}
        aria-label={`Like, ${likesCount} so far`}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-text-secondary hover:text-text-primary"
      >
        {liked ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
        {likesCount}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-error">{error}</p>}
    </div>
  );
};
