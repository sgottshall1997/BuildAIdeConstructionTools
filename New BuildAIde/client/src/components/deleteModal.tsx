import React from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "./ui/dialog";
import { X } from "lucide-react";
import { list } from "@/assets/svg";

const DeleteModal = ({
  open,
  close,
  onCancel,
  onDelete,
  projectName,
}: {
  open: boolean;
  close: (open: boolean) => void;
  onCancel: () => void;
  onDelete: () => void;
  projectName?: string;
}) => {
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-[620px] font-poppins [&>button.absolute]:hidden bg-white rounded-[20px] sm:rounded-[20px]">
        {/* Header */}
        <DialogHeader className="flex justify-between   items-start w-full">
          <DialogTitle className="flex items-center gap-2 text-red-600 w-full pb-5 border-b border-[#E2E8F080]">
            <div className="h-[50px] w-[50px] flex items-center justify-center rounded-md bg-[#F504081A]">
              {/* Replace with your icon */}
              <img src={list} alt="delete" />
            </div>
            <div className="pl-2">
              <p className="text-[#2A2A2A] font-semibold text-[20px] leading-[100%] capitalize">
                Delete Project
              </p>
              <p className="pt-2 font-normal text-[16px] leading-[100%] text-[#6B7280]">
                Delete your Project
              </p>
            </div>

            {/* Custom Close Button */}
            <DialogClose asChild>
              <button className="ml-auto p-2 rounded-full hover:bg-gray-100">
                <X className="h-7 w-7 text-gray-800" />
              </button>
            </DialogClose>
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="space-y-4">
          <div>
            <p className="font-medium text-[17px] leading-[100%] text-[#2A2A2A]">
              Are you sure you want to delete “{projectName ?? "this project"}”?
            </p>
            <p className="text-sm pt-3 text-gray-600">
              This action cannot be undone.
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-5">
            <Button
              variant="outline"
              onClick={onCancel}
              className="w-[128px] rounded-[8px] border-[1px] border-[#2A2A2A] py-2 text-sm"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={onDelete}
              className="w-[128px] bg-[#F50408] py-2 rounded-[8px] text-sm flex items-center"
            >
              Delete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;
