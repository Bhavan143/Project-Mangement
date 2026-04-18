import { useState } from "react";
import { XIcon } from "lucide-react";
import { useDispatch } from "react-redux";
import { addWorkspace } from "../features/workspaceSlice";
import toast from "react-hot-toast";

const CreateWorkspaceDialog = ({ isDialogOpen, setIsDialogOpen }) => {
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        image_url: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            return toast.error("Workspace name is required");
        }

        setIsSubmitting(true);

        const newWorkspace = {
            id: `ws_${Date.now()}`,
            name: formData.name,
            description: formData.description,
            image_url: formData.image_url || "https://ui-avatars.com/api/?name=" + encodeURIComponent(formData.name) + "&background=random",
            members: [],
            projects: [],
            owner: "currentUser@example.com", // dummy owner
        };

        dispatch(addWorkspace(newWorkspace));
        toast.success("Workspace created successfully");
        setIsSubmitting(false);
        setIsDialogOpen(false);
        setFormData({
            name: "",
            description: "",
            image_url: "",
        });
    };

    if (!isDialogOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/20 dark:bg-black/60 backdrop-blur flex items-center justify-center text-left z-[100]">
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 w-full max-w-lg text-zinc-900 dark:text-zinc-200 relative shadow-xl">
                <button 
                    className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200" 
                    onClick={() => setIsDialogOpen(false)} 
                >
                    <XIcon className="size-5" />
                </button>

                <h2 className="text-xl font-medium mb-4 text-zinc-900 dark:text-white">Create New Workspace</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Workspace Name */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Workspace Name</label>
                        <input 
                            type="text" 
                            value={formData.name} 
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                            placeholder="Enter workspace name" 
                            className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                            required 
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Description (Optional)</label>
                        <textarea 
                            value={formData.description} 
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
                            placeholder="Describe your workspace" 
                            className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm h-20 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        />
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Image URL (Optional)</label>
                        <input 
                            type="url" 
                            value={formData.image_url} 
                            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} 
                            placeholder="https://example.com/logo.png" 
                            className="w-full px-3 py-2 rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 mt-1 text-zinc-900 dark:text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        />
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-6">
                        <button 
                            type="button" 
                            onClick={() => setIsDialogOpen(false)} 
                            className="px-4 py-2 rounded border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium transition-colors" 
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            disabled={isSubmitting} 
                            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-sm font-medium transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50" 
                        >
                            {isSubmitting ? "Creating..." : "Create Workspace"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateWorkspaceDialog;
