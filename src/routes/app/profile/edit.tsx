import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  AppHeader,
  Button,
  Input,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { PROPERTY_TYPES } from "@/data/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/profile/edit")({
  component: EditProfileScreen,
});

function EditProfileScreen() {
  useEdgeSwipeBack();
  const navigate = useNavigate();
  const { user, updateUser, pushToast } = useApp();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [propertyType, setPropertyType] = useState<string>(
    user?.propertyType ?? PROPERTY_TYPES[0],
  );
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    updateUser({ name, email, phone, propertyType });
    window.setTimeout(() => {
      setSaving(false);
      pushToast("Profile updated", undefined, "success");
      navigate({ to: "/app/profile" });
    }, 350);
  };

  return (
    <ScreenContainer>
      <AppHeader title="Edit Profile" back fallbackTo="/app/profile" />
      <div className="space-y-4 px-4 pb-10 pt-2">
        <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <label className="block w-full">
          <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">
            Property Type
          </span>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="h-[50px] w-full rounded-xl border border-divider bg-surface px-4 text-[16px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <Button full loading={saving} onClick={save}>
          Save Changes
        </Button>
      </div>
    </ScreenContainer>
  );
}
