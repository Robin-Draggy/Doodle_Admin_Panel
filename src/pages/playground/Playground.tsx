import type { FC, JSX, ReactNode } from "react";
import { DemoForm } from "src/components/form/demo.form";
import { PrimaryButton } from "src/components/ui/button/primary.button";
import { SecondaryButton } from "src/components/ui/button/secondary.button";
import { Dropdown } from "src/components/ui/dropdown/dropdown";
import { Tabs } from "src/components/ui/tabs/tabs";

// const modalSizes = [
//   "sm",
//   "md",
//   "lg",
//   "xl",
//   "2xl",
//   "3xl",
//   "4xl",
//   "5xl",
//   "6xl",
//   "7xl",
//   "full",
// ] as const;

// const modalPositions = ["center", "left", "right", "top", "bottom"] as const;

export const Playground: FC = (): JSX.Element => {
  return (
    <div className="space-y-16 max-w-6xl mx-auto py-10">
      <PlaygroundComponent
        title="Button example"
        component={
          <div className="flex flex-wrap gap-4">
            <PrimaryButton type="button" outline>
              Primary outline
            </PrimaryButton>
            <PrimaryButton type="button" shape="circle">
              Primary circle
            </PrimaryButton>
            <PrimaryButton type="button" shape="circle" outline>
              Primary outline circle
            </PrimaryButton>

            <SecondaryButton type="button">Secondary</SecondaryButton>
            <SecondaryButton type="button" outline>
              Secondary outline
            </SecondaryButton>
            <SecondaryButton type="button" shape="circle">
              Secondary circle
            </SecondaryButton>
            <SecondaryButton type="button" shape="circle" outline>
              Secondary outline circle
            </SecondaryButton>
          </div>
        }
      />
      <PlaygroundComponent
        title="Dropdown Example"
        component={
          <div className="w-full max-w-xl mx-auto flex items-center justify-around gap-8">
            <Dropdown label="Dropdown label" menuPosition="right" menuSize="lg">
              <Dropdown.Item onClick={() => console.log("Item 1")}>
                Item 1
              </Dropdown.Item>
              <Dropdown.Item>Item 2</Dropdown.Item>
              <Dropdown.Item>Item 3</Dropdown.Item>
              <Dropdown.Item>Item 4</Dropdown.Item>
            </Dropdown>
            <Dropdown label="Dropdown label" menuPosition="left" menuSize="lg">
              <Dropdown.Item onClick={() => console.log("Item 1")}>
                Item 1
              </Dropdown.Item>
              <Dropdown.Item>Item 2</Dropdown.Item>
              <Dropdown.Item>Item 3</Dropdown.Item>
              <Dropdown.Item>Item 4</Dropdown.Item>
            </Dropdown>
            <Dropdown
              label="Dropdown label"
              menuPosition="center"
              menuSize="lg"
            >
              <Dropdown.Item onClick={() => console.log("Item 1")}>
                Item 1
              </Dropdown.Item>
              <Dropdown.Item>Item 2</Dropdown.Item>
              <Dropdown.Item>Item 3</Dropdown.Item>
              <Dropdown.Item>Item 4</Dropdown.Item>
            </Dropdown>
          </div>
        }
      />
      <PlaygroundComponent
        title="Tabs example"
        component={
          <Tabs items={["Tab 1", "Tab 2", "Tab 3", "Tab 4", "Tab 5"]}>
            <Tabs.Tab >
              <p>Tab 1 content</p>
              <p>Tab 1 content</p>
              <p>Tab 1 content</p>
            </Tabs.Tab>
            <Tabs.Tab>Tab 2 content</Tabs.Tab>
            <Tabs.Tab>Tab 3 content</Tabs.Tab>
            <Tabs.Tab>Tab 4 content</Tabs.Tab>
            <Tabs.Tab>Tab 5 content</Tabs.Tab>
          </Tabs>
        }
      />

      <PlaygroundComponent
        title="Form example"
        component={<DemoForm />}
      />
    </div>
  );
};

interface Props {
  title: string;
  component: ReactNode;
}

const PlaygroundComponent: FC<Props> = ({ title, component }): JSX.Element => {
  return (
    <div className="space-y-4">
      <div className="border-b border-primary dark:border-primary-light pb-2">
        <p className="text-lg font-semibold dark:text-white">{title}</p>
      </div>
      <div>{component}</div>
    </div>
  );
};
