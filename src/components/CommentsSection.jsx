
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getComments, addComment } from "../services/commentService";
import { toast } from "sonner";
import { z } from "zod";

const commentSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Comment cannot be empty")
    .max(2000, "Comment cannot exceed 2000 characters"),
});

function CommentsSection({ ticketId }) {
  const { token, user } = useAuth();

  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Fetch comments from the backend
  const fetchComments = async () => {
    try {
      setIsLoading(true);
      setError("");

      const { response, data } = await getComments(token, ticketId);

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch comments");
      }

      setComments(data.comments);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit a new comment
  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = commentSchema.safeParse({ message });

    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    try {
      setIsSending(true);

      const { response, data } = await addComment(
        token,
        ticketId,
        message.trim(),
      );

      if (!response.ok) {
        throw new Error(data.message || "Failed to add comment");
      }

      setComments((prev) => [...prev, data.comment]);
      setMessage("");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSending(false);
    }
  };

  // Fetch comments when the ticket changes
  useEffect(() => {
    fetchComments();
  }, [token, ticketId]);

  return (
    <div className="mt-8 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
      {/* Conversation header */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-800">Conversation</h2>

        <p className="text-sm text-slate-500">{comments.length} messages</p>
      </div>

      {/* Loading state */}
      {isLoading && (
        <p className="text-sm text-slate-500">Loading comments...</p>
      )}

      {/* Error state */}
      {!isLoading && error && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-red-600">{error}</p>

          <button
            type="button"
            onClick={fetchComments}
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Retry
          </button>
        </div>
      )}

      {/* Messages */}
      {!isLoading && !error && (
        <div className="space-y-6">
          {comments.length === 0 ? (
            <p className="text-sm text-slate-500">
              No comments yet. Start the conversation!
            </p>
          ) : (
            comments.map((comment) => {
              const isOwn =
                comment.author?._id?.toString() === user?.id?.toString();

              return (
                <div
                  key={comment._id}
                  className={`flex gap-3 ${isOwn ? "flex-row-reverse" : ""}`}
                >
                  {/* Avatar */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                    {comment.author?.fname?.charAt(0)}
                  </div>

                  {/* Message */}
                  <div
                    className={`flex max-w-[75%] flex-col gap-1 ${
                      isOwn ? "items-end" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-700 capitalize">
                        {comment.author?.fname} {comment.author?.lname}
                      </span>

                      <span className="text-slate-400 capitalize">
                        {comment.author?.role}
                      </span>

                      <span className="text-slate-400">
                        {new Date(comment.createdAt).toLocaleString("en-IN", {
                          month: "short",
                          day: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    {/* Message bubble */}
                    <div
                      className={`rounded-xl px-4 py-3 text-sm ${
                        isOwn
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {comment.message}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Reply form */}
      <form
        onSubmit={handleSubmit}
        className="mt-8 border-t border-slate-100 pt-5"
      >
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Write a reply
        </label>

        <div className="flex items-end gap-3">
          <textarea
            rows="2"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={isSending}
            className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
          />

          <button
            type="submit"
            disabled={isSending || isLoading || !message.trim()}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSending ? "Sending..." : "Send"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CommentsSection;