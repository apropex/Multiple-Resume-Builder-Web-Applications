//

import { format } from "date-fns";
import { LucideCirclePlus } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import ResumeSummaryCard from "../../components/Cards/ResumeSummaryCard";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import Modal from "../../components/Model";
import type { iResume } from "../../types";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import joinString from "../../utils/joinString";
import CreateResumeForm from "./CreateResumeForm";

export default function Dashboard() {
  const navigate = useNavigate();
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [allResume, setAllResume] = useState<iResume[] | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAllResumes = async () => {
    try {
      const { data } = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);
      setAllResume(data);
    } catch (error) {
      console.error("Error fetching resumes: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllResumes();
  }, []);

  if (loading) return null;

  return (
    <DashboardLayout activeMenu>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-7 pt-1 pb-6 px-4 md:px-0">
        <div
          className="h-[300px] flex flex-col gap-5 items-center justify-center bg-white rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/10 cursor-pointer"
          onClick={() => setOpenCreateModal(true)}
        >
          <div className="size-12 flex items-center justify-center bg-purple-200/60 rounded-2xl">
            <LucideCirclePlus className="text-xl text-purple-500" />
          </div>

          <h3 className="font-medium text-gray-800">Add New Resume</h3>
        </div>

        {allResume ? (
          allResume.map((resume, i) => (
            <ResumeSummaryCard
              key={i}
              imgUrl={resume.thumbnailLink}
              title={resume.title}
              lastUpdated={
                resume.updatedAt
                  ? format(new Date(resume.updatedAt), "PPpp")
                  : ""
              }
              onSelect={() => navigate(joinString("/resume/", resume._id!))}
            />
          ))
        ) : (
          <div className="w-full h-full grid place-content-center">
            <h5 className="text-xl font-semibold">No Resume Founds</h5>
          </div>
        )}
      </div>

      <Modal
        isOpen={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        hideHeader
      >
        <CreateResumeForm />
      </Modal>
    </DashboardLayout>
  );
}
