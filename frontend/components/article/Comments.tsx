'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Heart, Reply, MoreHorizontal, Send } from 'lucide-react'

interface Comment {
  id: string
  author: string
  date: string
  content: string
  likes: number
  replies?: Comment[]
}

const sampleComments: Comment[] = [
  {
    id: '1',
    author: 'Alex Thompson',
    date: '2 days ago',
    content:
      'This guide was incredibly helpful! I followed the tips and rewrote my resume. Already got 3 interview calls this week.',
    likes: 24,
    replies: [
      {
        id: '1-1',
        author: 'Sarah Mitchell',
        date: '1 day ago',
        content: 'That\'s amazing to hear, Alex! Keep us updated on your job search journey.',
        likes: 8,
      },
    ],
  },
  {
    id: '2',
    author: 'Maria Garcia',
    date: '5 days ago',
    content:
      'The ATS optimization section was a game-changer. I had no idea my resume was being rejected by automated systems.',
    likes: 18,
  },
  {
    id: '3',
    author: 'David Park',
    date: '1 week ago',
    content:
      'Great article! One question - how should I handle multiple career changes in my resume? The reverse chronological format seems challenging for that.',
    likes: 12,
    replies: [],
  },
]

function CommentItem({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) {
  const [isLiked, setIsLiked] = useState(false)
  const [showReply, setShowReply] = useState(false)

  return (
    <div className={`${isReply ? 'ml-12' : ''}`}>
      <div className="flex gap-3">
        <div className="size-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-semibold text-sm shrink-0">
          {comment.author.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground text-sm">{comment.author}</span>
            <span className="text-xs text-muted-foreground">{comment.date}</span>
          </div>
          <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
            {comment.content}
          </p>
          <div className="mt-2 flex items-center gap-4">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center gap-1 text-xs ${isLiked ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Heart className={`size-3.5 ${isLiked && 'fill-current'}`} />
              {comment.likes + (isLiked ? 1 : 0)}
            </button>
            <button
              onClick={() => setShowReply(!showReply)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <Reply className="size-3.5" />
              Reply
            </button>
          </div>
        </div>
      </div>

      {comment.replies?.map((reply) => (
        <CommentItem key={reply.id} comment={reply} isReply />
      ))}
    </div>
  )
}

export function Comments() {
  const [comment, setComment] = useState('')

  return (
    <section className="py-12 border-t border-border">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center gap-2 mb-8">
          <MessageSquare className="size-5 text-foreground" />
          <h2 className="text-2xl font-bold text-foreground">Comments</h2>
          <span className="text-sm text-muted-foreground">({sampleComments.length})</span>
        </div>

        {/* Comment input */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-4">
          <div className="flex gap-3">
            <div className="size-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground font-semibold text-sm shrink-0">
              ?
            </div>
            <div className="flex-1">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Join the discussion..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none resize-none"
                rows={3}
              />
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Sign in to comment
                </p>
                <button
                  disabled={!comment.trim()}
                  className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
                >
                  <Send className="size-3.5" />
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Comments list */}
        <div className="space-y-6">
          {sampleComments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <CommentItem comment={comment} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
