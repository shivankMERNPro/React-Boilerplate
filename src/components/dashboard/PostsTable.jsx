import React, { useState, useMemo } from "react";
import {
  Box,
  TextField,
  Avatar,
  Typography,
  Pagination,
  InputAdornment,
} from "@mui/material";
import { Search as SearchIcon, MoreHoriz } from "@mui/icons-material";

const PostItem = ({ post }) => (
  <div className="flex items-center justify-between p-4 mb-3 rounded-xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-all cursor-pointer group shadow-sm dark:shadow-none">
    <div className="flex items-center gap-4">
      <Avatar 
        sx={{ 
          bgcolor: `hsl(${post.userId * 40}, 70%, 50%)`,
          width: 40,
          height: 40,
          fontSize: '0.875rem'
        }}
      >
        U{post.userId}
      </Avatar>
      <div>
        <Typography variant="subtitle2" className="text-gray-900 dark:text-white font-semibold line-clamp-1">
          {post.title}
        </Typography>
        <Typography variant="caption" className="text-gray-500 dark:text-slate-400">
          Published 2 hours ago • User ID: {post.userId}
        </Typography>
      </div>
    </div>
    <div className="text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
      <MoreHoriz />
    </div>
  </div>
);

const PostsTable = ({ posts }) => {
  const [page, setPage] = useState(1);
  const rowsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = useMemo(() => {
    return (posts || []).filter((p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [posts, searchTerm]);

  const paginatedPosts = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredPosts.slice(start, start + rowsPerPage);
  }, [filteredPosts, page]);

  const totalPages = Math.ceil(filteredPosts.length / rowsPerPage);

  return (
    <Box>
      <Box mb={3}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search activities..."
          variant="outlined"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1);
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon className="text-gray-400" />
              </InputAdornment>
            ),
            sx: {
              borderRadius: '12px',
              bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
              '& fieldset': { border: 'none' },
              '& input': { 
                color: (theme) => theme.palette.mode === 'dark' ? 'white' : 'inherit'
              }
            }
          }}
        />
      </Box>

      <div className="min-h-[400px]">
        {paginatedPosts.length > 0 ? (
          paginatedPosts.map((p) => <PostItem key={p.id} post={p} />)
        ) : (
          <Box className="flex flex-col items-center justify-center py-10 text-gray-400 dark:text-gray-500">
            <Typography variant="body2">No activities found</Typography>
          </Box>
        )}
      </div>

      <Box mt={3} display="flex" justifyContent="center">
        <Pagination 
          count={totalPages} 
          page={page} 
          onChange={(_, val) => setPage(val)}
          sx={{
            '& .MuiPaginationItem-root': {
              color: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'white'
              }
            }
          }}
        />
      </Box>
    </Box>
  );
};

export default PostsTable;
