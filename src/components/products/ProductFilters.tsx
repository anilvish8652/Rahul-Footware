'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

export function ProductFilters() {

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const colors = ['White', 'Black', 'Blue', 'Red', 'Green', 'Nude'];
  
  return (
    <div className="space-y-8">
      <div className="md:hidden">
        <Select>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="popular">Popular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Accordion type="multiple" defaultValue={['gender', 'category', 'price']} className="w-full">
        <AccordionItem value="gender">
          <AccordionTrigger>Gender</AccordionTrigger>
          <AccordionContent>
            <RadioGroup defaultValue="all">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="gender-all" />
                <Label htmlFor="gender-all">All</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="men" id="gender-men" />
                <Label htmlFor="gender-men">Men</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="women" id="gender-women" />
                <Label htmlFor="gender-women">Women</Label>
              </div>
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent className="space-y-2">
             <div className="flex items-center space-x-2">
                <Checkbox id="cat-garments" />
                <Label htmlFor="cat-garments">Garments</Label>
              </div>
               <div className="flex items-center space-x-2">
                <Checkbox id="cat-shoes" />
                <Label htmlFor="cat-shoes">Shoes</Label>
              </div>
               <div className="flex items-center space-x-2">
                <Checkbox id="cat-sandals" />
                <Label htmlFor="cat-sandals">Sandals</Label>
              </div>
               <div className="flex items-center space-x-2">
                <Checkbox id="cat-dresses" />
                <Label htmlFor="cat-dresses">Dresses</Label>
              </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Price</AccordionTrigger>
          <AccordionContent className="px-1 pt-2">
            <Slider defaultValue={[10000]} max={40000} step={1000} />
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                <span>₹0</span>
                <span>₹40000</span>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="size">
          <AccordionTrigger>Size</AccordionTrigger>
          <AccordionContent className="grid grid-cols-3 gap-2">
            {sizes.map(size => (
              <Button variant="outline" key={size}>{size}</Button>
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="color">
          <AccordionTrigger>Color</AccordionTrigger>
          <AccordionContent className="space-y-2">
            {colors.map(color => (
                <div key={color} className="flex items-center space-x-2">
                    <Checkbox id={`color-${color}`} />
                    <Label htmlFor={`color-${color}`}>{color}</Label>
                </div>
            ))}
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}

function Button(props) {
    return <button {...props} className="border rounded-md px-3 py-1 text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" />
}
