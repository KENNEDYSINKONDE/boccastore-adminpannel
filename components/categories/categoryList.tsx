import { CiEdit } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";
import Button from "@/components/ui/Button";
export const CategoryList = ({
  categories,
  onEdit,
  onDelete,
}: {
  categories: any[];
  onEdit: (cat: any) => void;
  onDelete: (id: number) => void;
}) => (
  <div className="mt-0 w-full overscroll-y-auto">
    <h2 className="text-xl font-semibold mb-4">Category List</h2>
    {categories.length === 0 ? (
      <p className="text-gray-500 text-center">No categories found</p>
    ) : (
      <div className="max-h-96 overflow-y-auto border rounded">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Slug</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
  {(categories || []).map((cat: any) => (
    <tr key={cat.id} className="text-center">
      <td className="border p-2">{cat.name}</td>
      <td className="border p-2">{cat.slug}</td>
      <td className="border p-2">{cat.description}</td>
      <td className="border p-2 flex justify-center gap-2 ">
        <Button label={<CiEdit />} type="button" onClick={() => onEdit(cat)} />
        <Button label={<RiDeleteBin6Line />} type="button" onClick={() => onDelete(cat.id)} />
      </td>
    </tr>
  ))}
</tbody>

      </table>
      </div>
    )}
  </div>
);
