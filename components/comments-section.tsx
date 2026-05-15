'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Heart, Reply, ChevronDown, ChevronUp, Loader2, Send, MoreHorizontal } from 'lucide-react';
import { toast } from 'sonner';

interface CommentAuthor {
  id: string;
  name: string;
  handle: string;
  avatar: string;
}

interface Comment {
  id: string;
  content: string;
  author: CommentAuthor;
  createdAt: string;
  likes: number;
  replies?: Comment[];
  liked?: boolean;
}

interface CommentsSectionProps {
  postId: string;
  isOpen: boolean;
  onClose: () => void;
  commentCount?: number;
}

function timeAgo(date: string): string {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'आत्ताच';
  if (mins < 60) return `${mins} मि. आधी`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} ता. आधी`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} दि. आधी`;
  return new Date(date).toLocaleDateString('mr-IN');
}

function CommentItem({ comment, postId, depth = 0 }: { comment: Comment; postId: string; depth?: number }) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [liked, setLiked] = useState(comment.liked || false);
  const [likeCount, setLikeCount] = useState(comment.likes || 0);
  const [showReplies, setShowReplies] = useState(depth < 2);
  const [submitting, setSubmitting] = useState(false);
  const replyRef = useRef<HTMLTextAreaElement>(null);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    try {
      setSubmitting(true);
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, content: replyContent, parentId: comment.id }),
      });

      if (res.ok) {
        toast.success('उत्तर पोस्ट केले! 🎯');
        setShowReplyForm(false);
        setReplyContent('');
        if (!comment.replies) comment.replies = [];
        const data = await res.json();
        comment.replies.unshift(data.comment);
      } else {
        toast.error('उत्तर पोस्ट करण्यात अयशस्वी');
      }
    } catch {
      toast.error('उत्तर पोस्ट करण्यात अयशस्वी');
    } finally {
      setSubmitting(false);
    }
  };

  const replies = comment.replies || [];

  return (
    <div className={`${depth > 0 ? 'ml-6 pl-4 border-l-2 border-border/60' : ''}`}>
      <div className="flex gap-3 group">
        <div className="relative flex-shrink-0">
          <div className={`w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5`}>
            <img
              src={comment.author.avatar}
              alt={comment.author.name}
              className="rounded-full object-cover w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="bg-muted/40 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm text-foreground font-devanagari">{comment.author.name}</span>
              <span className="text-xs text-muted-foreground font-devanagari">@{comment.author.handle}</span>
              <span className="text-xs text-muted-foreground ml-auto font-devanagari">{timeAgo(comment.createdAt)}</span>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed font-devanagari whitespace-pre-wrap">{comment.content}</p>
          </div>

          <div className="flex items-center gap-4 mt-1 px-4">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 text-xs transition-colors font-devanagari ${
                liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-red-500' : ''}`} />
              {likeCount > 0 && <span>{likeCount}</span>}
            </button>
            <button
              onClick={() => {
                setShowReplyForm(!showReplyForm);
                setTimeout(() => replyRef.current?.focus(), 100);
              }}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors font-devanagari"
            >
              <Reply className="w-3.5 h-3.5" />
              उत्तर
            </button>
            {replies.length > 0 && (
              <button
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors font-devanagari"
              >
                {showReplies ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                {replies.length} उत्तर{depth > 0 ? 'े' : 'े'}
              </button>
            )}
          </div>

          {showReplyForm && (
            <form onSubmit={handleReply} className="mt-2 ml-4 flex gap-2">
              <textarea
                ref={replyRef}
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="उत्तर लिहा..."
                className="flex-1 resize-none bg-muted/50 text-foreground rounded-xl border border-border/50 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[44px] text-sm font-devanagari"
                rows={2}
                disabled={submitting}
              />
              <button
                type="submit"
                disabled={submitting || !replyContent.trim()}
                className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium font-devanagari disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors self-end"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          )}

          {showReplies && replies.length > 0 && (
            <div className="mt-3 space-y-3">
              {replies.map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  postId={postId}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CommentsSection({ postId, isOpen, onClose, commentCount }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/comments?postId=${postId}`);
      const data = await res.json();
      if (res.ok) setComments(data.comments);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && postId) {
      fetchComments();
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      setSubmitting(true);
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, content: newComment }),
      });

      if (res.ok) {
        const data = await res.json();
        setComments([data.comment, ...comments]);
        setNewComment('');
        toast.success('टिप्पणी पोस्ट केली! ✨');
      } else {
        toast.error('टिप्पणी पोस्ट करण्यात अयशस्वी');
      }
    } catch {
      toast.error('टिप्पणी पोस्ट करण्यात अयशस्वी');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div
        className="bg-card w-full sm:max-w-2xl max-h-[85vh] overflow-hidden rounded-t-2xl sm:rounded-2xl flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold font-devanagari">टिप्पण्या</h3>
            {commentCount !== undefined && (
              <span className="px-2.5 py-0.5 rounded-full bg-muted text-xs text-muted-foreground font-devanagari">
                {commentCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-colors text-sm font-devanagari"
          >
            बंद करा
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <p className="text-muted-foreground font-devanagari text-lg mb-1">अजून कोणत्याही टिप्पण्या नाहीत</p>
              <p className="text-sm text-muted-foreground/70 font-devanagari">पहिली टिप्पणी करा!</p>
            </div>
          ) : (
            comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} postId={postId} />
            ))
          )}
        </div>

        <div className="p-4 border-t border-border bg-muted/20">
          <form onSubmit={handleSubmit} className="flex gap-3 items-end">
            <div className="flex-1">
              <textarea
                ref={inputRef}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="तुमची टिप्पणी लिहा..."
                className="w-full resize-none bg-muted/50 text-foreground rounded-xl border border-border/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[44px] max-h-[120px] text-sm font-devanagari"
                rows={1}
                disabled={submitting}
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.style.height = 'auto';
                  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
                }}
              />
            </div>
            <button
              type="submit"
              disabled={submitting || !newComment.trim()}
              className="px-5 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-medium font-devanagari disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-95 flex items-center gap-2"
            >
              {submitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">पोस्ट</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
