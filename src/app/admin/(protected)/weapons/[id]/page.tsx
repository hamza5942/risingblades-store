import WeaponForm from "@/components/admin/WeaponForm";
export default async function EditWeaponPage({params}:PageProps<"/admin/weapons/[id]">){const {id}=await params;return <WeaponForm id={id}/>}
