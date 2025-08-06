import { PaginationQuery } from '../types';

export const getPagination = (query: PaginationQuery) => {
  const page = Math.max(1, parseInt(query.page?.toString() || '1', 10));
  const limit = Math.min(50, Math.max(1, parseInt(query.limit?.toString() || '10', 10)));
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

export const buildSortObject = (sort?: string, order?: 'asc' | 'desc') => {
  const sortObj: Record<string, 1 | -1> = {};
  
  if (sort) {
    sortObj[sort] = order === 'asc' ? 1 : -1;
  } else {
    sortObj.createdAt = -1; // Default sort by creation date descending
  }
  
  return sortObj;
};

export const formatResponse = <T>(
  success: boolean,
  data?: T,
  message?: string,
  error?: string
) => {
  return {
    success,
    ...(message && { message }),
    ...(data !== undefined && { data }),
    ...(error && { error })
  };
};

export const getPaginationMeta = (
  page: number,
  limit: number,
  total: number
) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    pagination: {
      currentPage: page,
      totalPages,
      totalItems: total,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
};
