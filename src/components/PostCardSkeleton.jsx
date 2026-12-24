import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Bookmark, Heart, MessageCircle, Repeat2 } from "lucide-react";

export default function PostCardSkeleton({
  showImage = false,
  showComment = false,
}) {
  return (
    <article className="panel post-card" aria-hidden="true">
      <header className="post-header">
        <span className="avatar overflow-hidden">
          <Skeleton
            circle
            inline
            height="100%"
            containerClassName="block size-full leading-none"
          />
        </span>

        <div className="member-name">
          <strong>
            <Skeleton width={120} />
          </strong>
          <span>
            <Skeleton width={155} height={12} />
          </span>
        </div>
      </header>

      <p className="post-body">
        <Skeleton count={1.65} />
      </p>

      {showImage && (
        <Skeleton
          inline
          className="post-image"
          style={{ aspectRatio: "16 / 9", height: "auto" }}
          containerClassName="block leading-none"
        />
      )}

      <div className="post-actions">
        {[Heart, MessageCircle, Repeat2].map((Icon, index) => (
          <button key={index} type="button" disabled>
            <Icon />
            <Skeleton inline width={18} height={12} />
          </button>
        ))}

        <button type="button" className="save-post" disabled>
          <Bookmark />
        </button>
      </div>

      {showComment && (
        <div className="border-t border-gray-200 px-4 py-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-500">
            Top Comment
          </h3>

          <div className="flex items-start gap-3">
            <Skeleton
              circle
              width={40}
              height={40}
              containerClassName="shrink-0 leading-none"
            />

            <div className="min-w-0 flex-1 rounded-2xl bg-gray-100 px-4 py-2">
              <h4 className="text-sm font-semibold">
                <Skeleton width="35%" />
              </h4>
              <p className="px-4 py-3">
                <Skeleton width="75%" />
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
