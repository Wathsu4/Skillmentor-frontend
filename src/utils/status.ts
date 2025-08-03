// MVP Status utilities
export type SessionStatus = "PENDING" | "ACCEPTED" | "COMPLETED";

// Only MVP status values
export const statusOptions: SessionStatus[] = [
  "PENDING",
  "ACCEPTED",
  "COMPLETED",
];

// Status color mapping for UI components
export const getStatusColor = (status: SessionStatus): string => {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-800";
    case "ACCEPTED":
      return "bg-blue-100 text-blue-800";
    case "COMPLETED":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Status badge variant for shadcn/ui components
export const getStatusBadgeVariant = (
  status: SessionStatus
): "default" | "secondary" | "destructive" | "outline" => {
  switch (status) {
    case "PENDING":
      return "outline";
    case "ACCEPTED":
      return "default";
    case "COMPLETED":
      return "secondary";
    default:
      return "outline";
  }
};

// Human readable status labels
export const getStatusLabel = (status: SessionStatus): string => {
  switch (status) {
    case "PENDING":
      return "Pending Review";
    case "ACCEPTED":
      return "Session Confirmed";
    case "COMPLETED":
      return "Session Completed";
    default:
      return status;
  }
};

// Status descriptions for UI
export const getStatusDescription = (status: SessionStatus): string => {
  switch (status) {
    case "PENDING":
      return "Your booking is awaiting admin approval";
    case "ACCEPTED":
      return "Your session has been confirmed by admin";
    case "COMPLETED":
      return "Your session has been completed successfully";
    default:
      return "";
  }
};
