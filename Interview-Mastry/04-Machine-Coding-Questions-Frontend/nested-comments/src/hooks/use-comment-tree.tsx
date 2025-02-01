import { useState } from "react";
import { Comment } from "../components/types";

const useCommentTree = (initialComments: Comment[]) => {
  const [comments, setComments] = useState<Comment[]>(initialComments);

  const insertNode = (tree: Comment[], commentId: number, content: Comment) => {
    return tree.map((comment) => {
      if (comment.id === commentId) {
        return {
          ...comment,
          replies: [...comment.replies, content],
        };
      } else if (comment.replies && comment.replies.length > 0) {
        return {
          ...comment,
          replies: insertNode(comment.replies, commentId, content),
        };
      }
      return comment;
    });
  };

  const insertComment = (commentId: number, content: Comment) => {
    const newComment = {
      id: Date.now(),
      content,
      votes: 0,
      timestamp: new Date().toISOString(),
      replies: [],
    };
    if (commentId) {
      setComments((prevComment) =>
        insertNode(prevComment, commentId, newComment)
      );
    } else {
      setComments((prevComment) => [newComment, ...prevComment]);
    }
  };

  const editNode = (tree, commentId, content) => {
    return tree.map((comment) => {
      if (comment.id === commentId) {
        return {
          ...comment,
          content,
          timestamp: new Date().toISOString(),
        };
      } else if (comment.replies && comment.replies.length > 0) {
        return {
          ...comment,
          replies: editNode(comment.replies, commentId, content),
        };
      }
      return comment;
    });
  };

  const editComment = (commentId, content) => {
    setComments((prevComment) => editNode(prevComment, commentId, content));
  };

  const deleteNode = (tree, commentId) => {
    return tree.reduce((acc, comment) => {
      if (comment.id === commentId) {
        return acc;
      }

      if (comment.replies && comment.replies.length > 0) {
        const updatedReplies = deleteNode(comment.replies, commentId);
        const updatedComment = { ...comment, replies: updatedReplies };
        return [...acc, updatedComment];
      }
      return [...acc, comment];
    }, []);
  };

  const deleteComment = (commentId) => {
    setComments((prevComments) => deleteNode(prevComments, commentId));
  };

  const upDownVoteNode = (tree, upvote, commentId) => {
    return tree.map((comment) => {
      if (comment.id === commentId) {
        return {
          ...comment,
          votes: upvote ? comment.votes + 1 : comment.votes - 1,
        };
      } else if (comment.replies && comment.replies.length > 0) {
        return {
          ...comment,
          replies: upDownVoteNode(comment.replies, upvote, commentId),
        };
      }
      return comment;
    });
  };

  const upDownVoteComment = (upvote = true, commentId) => {
    setComments((prevComment) =>
      upDownVoteNode(prevComment, upvote, commentId)
    );
  };

  const sortNodes = (tree, sortOrder) => {
    return tree.slice().sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.timestamp) - new Date(a.timestamp);
      } else if (sortOrder === "oldest") {
        return new Date(a.timestamp) - new Date(b.timestamp);
      } else if (sortOrder === "most-voted") {
        return b.votes - a.votes;
      }
      return 0;
    });
  };

  const sortComments = (sortOrder) => {
    setComments((prevComment) => sortNodes(prevComment, sortOrder));
  };

  return {
    comments,
    insertComment,
    editComment,
    deleteComment,
    upDownVoteComment,
    sortComments,
  };
};

export default useCommentTree;
