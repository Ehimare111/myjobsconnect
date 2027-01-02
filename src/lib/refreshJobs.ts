import { revalidatePath } from "next/cache";

/** Rebuilds one job's saved page, after it is posted or edited. */
export const refreshJobPage = (id: string) => revalidatePath(`/jobs/${id}`);

/** Rebuilds every saved job page, after a job is closed, hidden, reopened, featured or deleted: other pages list it under similar jobs. */
export const refreshAllJobPages = () => revalidatePath("/(saved)/jobs/[id]", "page");
