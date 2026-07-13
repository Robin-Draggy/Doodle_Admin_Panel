import { useEffect, useMemo, useState } from "react";

export interface UseDataTablePaginationOptions {
  initialPageSize?: number;
}

export function useDataTablePagination<T>(
  data: T[],
  options: UseDataTablePaginationOptions = {}
) {
  const {
    initialPageSize = 10,
  } = options;

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);


  const totalItems = data.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);


  useEffect(() => {
    setCurrentPage(1);
  }, [data]);


  const startIndex = (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedData = useMemo(() => {
    return data.slice(startIndex, endIndex);
  }, [data, startIndex, endIndex]);

  const startItem =
    totalItems === 0
      ? 0
      : startIndex + 1;

  const endItem = Math.min(
    endIndex,
    totalItems
  );


  const canGoPrevious = currentPage > 1;

  const canGoNext =
    currentPage < totalPages;

  const goToPage = (page: number) => {
    const nextPage = Math.min(
      Math.max(page, 1),
      totalPages
    );

    setCurrentPage(nextPage);
  };

  const nextPage = () => {
    if (canGoNext) {
      setCurrentPage((page) => page + 1);
    }
  };

  const previousPage = () => {
    if (canGoPrevious) {
      setCurrentPage((page) => page - 1);
    }
  };

  const changePageSize = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  return {
    paginatedData,

    currentPage,
    pageSize,

    totalItems,
    totalPages,

    startItem,
    endItem,

    canGoPrevious,
    canGoNext,

    nextPage,
    previousPage,
    goToPage,

    setCurrentPage,
    setPageSize: changePageSize,
  };
}