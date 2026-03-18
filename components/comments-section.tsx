'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Heart, Reply } from 'lucide-react';
import { toast } from 'sonner';

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    handle: string;
    avatar: string;
  };
  createdAt: string;
  replies?: Comment[];
}

interface CommentsSectionProps {
  postId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function CommentsSection({ postId, isOpen, onClose }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/comments?postId=${postId}`);
      const data = await res.json();
      if (res.ok) {
        setComments(data.comments);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && postId) {
      fetchComments();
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
        toast.success('टिप्पणी पोस्ट केली!');
      }
    } catch (error) {
      console.error('Error posting comment:', error);
      toast.error('टिप्पणी पोस्ट करण्यात अयशस्वी');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div 
        className="bg-card w-full sm:max-w-2xl max-h-[90vh] overflow-hidden rounded-t-xl sm:rounded-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="text-lg font-bold font-devanagari">टिप्पण्या</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            बंद करा
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground font-devanagari">लोड होत आहे...</div>
          ) : comments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground font-devanagari">अजून कोणत्याही टिप्पण्या नाहीत.</div>
          ) : (
            comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))
          )}
        </div>

        {/* Comment Form */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-border">
          <div className="flex gap-3">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="तुमची टिप्पणी लिहा..."
              className="flex-1 resize-none bg-muted text-foreground rounded-lg border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary min-h-[80px] font-devanagari"
              disabled={submitting}
            />
            <button
              type="submit"
              disabled={submitting || !newComment.trim()}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium font-devanagari disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
            >
              {submitting ? 'लोड...' : 'पोस्ट'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CommentItem({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId: comment.id, content: replyContent, parentId: comment.id }),
      });

      if (res.ok) {
        toast.success('उत्तर पोस्ट केले!');
        setShowReplyForm(false);
        setReplyContent('');
      }
    } catch (error) {
      console.error('Error posting reply:', error);
    }
  };

  return (
    <div className={`${isReply ? 'ml-8 pl-4 border-l-2 border-border' : ''}`}>
      <div className="flex gap-3">
        <img
          src={comment.author.avatar}
          alt={comment.author.name}
          className="w-8 h-8 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm font-devanagari">{comment.author.name}</span>
            <span className="text-xs text-muted-foreground font-devanagari">@{comment.author.handle}</span>
          </div>
          <p className="text-sm text-foreground/80 mt-1 font-devanagari">{comment.content}</p>
          
          <div className="flex items-center gap-4 mt-2">
            <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground font-devanagari">
              <Heart className="w-3 h-3" />
              पसंद
            </button>
            <button 
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground font-devanagari"
            >
              <Reply className="w-3 h-3" />
              उत्तर
            </button>
          </div>

          {showReplyForm && (
            <form onSubmit={handleReply} className="mt-2 flex gap-2">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="उत्तर लिहा..."
                className="flex-1 resize-none bg-muted text-foreground rounded-lg border border-border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary min-h-[60px] text-sm font-devanagari"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium font-devanagari hover:bg-primary/90 transition-colors"
              >
                पोस्ट
              </button>
            </form>
          )}

          {/* Replies */}
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-3 space-y-3">
              {comment.replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} isReply />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
