import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AppHeader,
  Button,
  Card,
  EmptyState,
  IconButton,
  Input,
  ScreenContainer,
  Sheet,
  TextArea,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { IMAGES } from "@/data/content";
import { useApp, type Property } from "@/lib/store";

export const Route = createFileRoute("/app/profile/properties")({
  component: PropertiesScreen,
});

const emptyForm = (): Omit<Property, "id"> => ({
  label: "Home",
  address1: "",
  address2: "",
  city: "",
  state: "MD",
  zip: "",
  sizeNote: "",
  notes: "",
});

function PropertiesScreen() {
  useEdgeSwipeBack();
  const { properties, addProperty, updateProperty, removeProperty, pushToast } = useApp();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm());
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm());
    setOpen(true);
  };

  const openEdit = (p: Property) => {
    setEditingId(p.id);
    setForm({
      label: p.label,
      address1: p.address1,
      address2: p.address2 ?? "",
      city: p.city,
      state: p.state,
      zip: p.zip,
      sizeNote: p.sizeNote ?? "",
      notes: p.notes ?? "",
    });
    setOpen(true);
  };

  const save = () => {
    if (editingId) {
      updateProperty(editingId, form);
      pushToast("Property updated", undefined, "success");
    } else {
      addProperty(form);
      pushToast("Property added", undefined, "success");
    }
    setOpen(false);
  };

  return (
    <ScreenContainer>
      <AppHeader
        title="My Properties"
        back
        fallbackTo="/app/profile"
        right={<IconButton icon={Plus} label="Add property" onClick={openAdd} />}
      />
      <div className="px-4 pb-10 pt-2">
        {!properties.length ? (
          <EmptyState
            image={IMAGES.emptyProperties}
            title="No saved properties"
            body="Add an address so booking and visit scheduling are faster next time."
            action={
              <Button full onClick={openAdd}>
                Add Property
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {properties.map((p) => (
              <Card key={p.id} className="relative">
                <button type="button" className="w-full text-left" onClick={() => openEdit(p)}>
                  <div className="pr-10 text-[17px] font-semibold text-foreground">{p.label}</div>
                  <p className="mt-1 text-[15px] text-text-secondary">
                    {p.address1}
                    {p.address2 ? `, ${p.address2}` : ""}
                  </p>
                  <p className="text-[15px] text-text-secondary">
                    {p.city}, {p.state} {p.zip}
                  </p>
                  {p.sizeNote ? (
                    <p className="mt-2 text-[13px] text-text-secondary">{p.sizeNote}</p>
                  ) : null}
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${p.label}`}
                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-destructive"
                  onClick={() => setDeleteId(p.id)}
                >
                  <Trash2 size={18} />
                </button>
              </Card>
            ))}
            <Button full variant="outline" onClick={openAdd}>
              Add Property
            </Button>
          </div>
        )}
      </div>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={editingId ? "Edit Property" : "Add Property"}
      >
        <div className="max-h-[60vh] space-y-3 overflow-y-auto pb-2">
          <Input
            label="Label"
            value={form.label}
            onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
          />
          <Input
            label="Address 1"
            value={form.address1}
            onChange={(e) => setForm((f) => ({ ...f, address1: e.target.value }))}
          />
          <Input
            label="Address 2"
            value={form.address2}
            onChange={(e) => setForm((f) => ({ ...f, address2: e.target.value }))}
          />
          <div className="grid grid-cols-2 gap-2">
            <Input
              label="City"
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            />
            <Input
              label="State"
              value={form.state}
              onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))}
            />
          </div>
          <Input
            label="ZIP"
            inputMode="numeric"
            maxLength={5}
            value={form.zip}
            onChange={(e) =>
              setForm((f) => ({ ...f, zip: e.target.value.replace(/\D/g, "").slice(0, 5) }))
            }
          />
          <Input
            label="Lot size / notes"
            value={form.sizeNote}
            onChange={(e) => setForm((f) => ({ ...f, sizeNote: e.target.value }))}
          />
          <TextArea
            label="Access notes"
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          />
          <Button full onClick={save}>
            Save Property
          </Button>
        </div>
      </Sheet>

      <Sheet open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Property">
        <p className="mb-4 text-center text-[15px] text-text-secondary">
          Remove this property from your saved addresses?
        </p>
        <div className="space-y-2 pb-2">
          <Button
            full
            variant="destructive"
            onClick={() => {
              if (deleteId) removeProperty(deleteId);
              setDeleteId(null);
              pushToast("Property removed", undefined, "success");
            }}
          >
            Delete
          </Button>
          <Button full variant="secondary" onClick={() => setDeleteId(null)}>
            Cancel
          </Button>
        </div>
      </Sheet>
    </ScreenContainer>
  );
}
